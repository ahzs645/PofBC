// gcc -O3 -march=native -ffast-math -shared -fPIC match.c -o match.so -lm
#include <math.h>
#include <string.h>
#define R 52
#define CAP 32
#define PAD 10
#define MX 1600
typedef struct { int w; float adv, lsb; const float *m; } G; // m: [w][R] column-major coverage at cap 32
static void blur(float *a, int W, float s) { // two box passes each way
  static __thread float t[MX * R]; int r = (int)(s * 1.2f + .5f); if (r < 1) return; float q = 1.f / (2 * r + 1);
  for (int p = 0; p < 2; p++) { for (int y = 0; y < R; y++) { float c = 0; for (int x = -r; x <= r; x++) c += (x >= 0 && x < W) ? a[x * R + y] : 0; for (int x = 0; x < W; x++) { t[x * R + y] = c * q; int o = x - r, n = x + r + 1; if (o >= 0) c -= a[o * R + y]; if (n < W) c += a[n * R + y]; } }
    for (int x = 0; x < W; x++) { float *b = t + x * R, *d = a + x * R, c = 0; for (int y = -r; y <= r; y++) c += b[y < 0 ? 0 : y]; for (int y = 0; y < R; y++) { d[y] = c * q; int o = y - r, n = y + r + 1; c -= b[o < 0 ? 0 : o]; c += b[n >= R ? R - 1 : n]; } } } }
/* p = {k, sp, x0, hs, v0, wt}; cen = cell centres for stacked letters, or null */
static float eval(const float *T, int W, const G *g, int n, const float *cen, const float *p, float sig, int xa, int xb, int ya, int yb) {
  static __thread float a[MX * R]; memset(a, 0, sizeof(float) * W * R); float k = p[0], hs = p[3], v0 = p[4], pen = 0, tot = 0;
  for (int i = 0; i < n; i++) tot += g[i].adv * k + (i < n - 1 ? p[1] : 0); pen = W / 2.f + p[2] - tot / 2;
  int y0[R]; float fy[R]; for (int y = 0; y < R; y++) { float s = ((y + .5f) - (PAD + CAP / 2.f) - v0) / hs + PAD + CAP / 2.f - .5f; int q = (int)floorf(s); y0[y] = q; fy[y] = s - q; }
  for (int i = 0; i < n; i++) { float at = cen ? cen[i] + p[2] - g[i].adv * k / 2 : pen; pen += g[i].adv * k + p[1]; if (!g[i].w) continue; float l = at + g[i].lsb * k, r = l + g[i].w * k; int x1 = (int)floorf(l), x2 = (int)ceilf(r); if (x1 < 0) x1 = 0; if (x2 > W) x2 = W;
    for (int x = x1; x < x2; x++) { float s = ((x + .5f) - l) / k - .5f; int q = (int)floorf(s); float f = s - q; const float *A = (q >= 0 && q < g[i].w) ? g[i].m + q * R : 0, *B = (q + 1 >= 0 && q + 1 < g[i].w) ? g[i].m + (q + 1) * R : 0; float c[R + 2]; c[0] = c[R + 1] = 0; for (int y = 0; y < R; y++) c[y + 1] = (A ? A[y] * (1 - f) : 0) + (B ? B[y] * f : 0);
      float *d = a + x * R; for (int y = 0; y < R; y++) { int j = y0[y] + 1; if (j < 0 || j > R) continue; float v = c[j] * (1 - fy[y]) + c[j + 1 > R + 1 ? R + 1 : j + 1] * fy[y]; if (v > d[y]) d[y] = v; } } }
  blur(a, W, sig); float e = 0, z = 1e-6; for (int x = xa; x < xb; x++) for (int y = ya; y < yb; y++) { float u = a[x * R + y], t = T[x * R + y]; e += (u - t) * (u - t); z += u * u + t * t; } return e / z; }
int FULL = 3; void full(int v) { FULL = v; }
float quick(const float *T, int W, const G *g, int n, const float *cen, float k0, float w0, float sig, int xa, int xb, int ya, int yb, float *out) {
  float best = 9, adv = 0; for (int i = 0; i < n; i++) adv += g[i].adv; if (adv <= 0) return 9; const float S[4] = {-.8f, 1.f, 3.5f, 7.f}, Z[3] = {1.f, .97f, 1.035f};
  if (cen) { for (int i = 0; i < 6; i++) { float p[6] = {k0 * (.7f + .13f * i), 0, 0, 1, 0, 0}, e = eval(T, W, g, n, cen, p, sig, xa, xb, ya, yb); if (e < best) { best = e; memcpy(out, p, 24); } } return best; }
  for (int s = 0; s < 4; s++) for (int z = 0; z < FULL; z++) { float k = (w0 * Z[z] - S[s] * (n - 1)) / adv; if (k < .35f || k > 2.6f) continue; float p[6] = {k, S[s], 0, 1, 0, 0}, e = eval(T, W, g, n, cen, p, sig, xa, xb, ya, yb); if (e < best) { best = e; memcpy(out, p, 24); } } return best; }
float refine(const float *T, int W, const G *g, int n, const float *cen, float sig, int xa, int xb, int ya, int yb, float *p, int passes) {
  float st[5] = {.05f, 1.f, 1.f, .04f, .8f}, lo[5] = {.35f, -5, -14, .84f, -4}, hi[5] = {2.6f, 30, 14, 1.18f, 4}, adv = 0, best = eval(T, W, g, n, cen, p, sig, xa, xb, ya, yb); for (int i = 0; i < n; i++) adv += g[i].adv;
  for (int q = 0; q < passes; q++) for (int j = 0; j < 5; j++) { if (j == 1 && (cen || n < 2)) continue; int ok = 0; for (int s = -1; s <= 1 && !ok; s += 2) { float c[6]; memcpy(c, p, 24); c[j] += s * st[j]; if (c[j] < lo[j] || c[j] > hi[j]) continue; if (j == 1) { c[0] -= s * st[1] * (n - 1) / adv; if (c[0] < .35f) continue; } float e = eval(T, W, g, n, cen, c, sig, xa, xb, ya, yb); if (e < best) { best = e; memcpy(p, c, 24); ok = 1; } } st[j] *= ok ? 1.3f : .55f; }
  return best; }
