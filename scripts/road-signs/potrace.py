"""Read fitted cubic paths from libpotrace. Input scanlines and SVG both start at the top."""
from ctypes import POINTER, Structure, c_double, c_int, c_ulong, c_void_p, CDLL, byref
from ctypes.util import find_library
import numpy as np

class Bitmap(Structure):
    _fields_ = [('w', c_int), ('h', c_int), ('dy', c_int), ('map', POINTER(c_ulong))]

class Point(Structure):
    _fields_ = [('x', c_double), ('y', c_double)]

class Curve(Structure):
    _fields_ = [('n', c_int), ('tag', POINTER(c_int)), ('points', POINTER(Point * 3))]

class Path(Structure):
    pass

Path._fields_ = [('area', c_int), ('sign', c_int), ('curve', Curve), ('next', POINTER(Path))]

class State(Structure):
    _fields_ = [('status', c_int), ('paths', POINTER(Path))]

lib = CDLL(find_library('potrace') or 'libpotrace.so.0')
lib.potrace_param_default.restype = c_void_p
lib.potrace_trace.argtypes = [c_void_p, POINTER(Bitmap)]
lib.potrace_trace.restype = POINTER(State)
lib.potrace_state_free.argtypes = [POINTER(State)]
# Public initial fields of potrace_param_t. Leave all remaining parameters at their defaults.
class Parameters(Structure):
    _fields_ = [('turdsize', c_int), ('turnpolicy', c_int), ('alphamax', c_double)]

params = lib.potrace_param_default()
precise = lib.potrace_param_default()
Parameters.from_address(precise).alphamax = .82

def trace(mask, fine=False):
    """Output is in tenths of a pixel. Contours, including counters, form a compound path."""
    h, w = mask.shape
    word = np.dtype('L').itemsize
    bitrows = np.packbits(mask, axis=1)
    packed = np.pad(bitrows, ((0, 0), (0, -bitrows.shape[1] % word))).view('>u%d' % word).astype('L')
    bits = Bitmap(w, h, packed.shape[1], packed.ctypes.data_as(POINTER(c_ulong)))
    state = lib.potrace_trace(precise if fine else params, byref(bits))
    scale = 5 if fine else 10
    def pt(p):
        return f'{round(p.x * scale)} {round(p.y * scale)}'
    out = []
    try:
        if not state or state.contents.status:
            raise ValueError('Incomplete trace')
        node = state.contents.paths
        while node:
            curve = node.contents.curve
            out.append('M' + pt(curve.points[curve.n - 1][2]))
            for i in range(curve.n):
                a, b, c = curve.points[i]
                out.append(('C' + pt(a) + ' ' if curve.tag[i] == 1 else 'L') + pt(b) + ' ' + pt(c))
            out.append('Z')
            node = node.contents.next
    finally:
        if state:
            lib.potrace_state_free(state)
    return ''.join(out)
