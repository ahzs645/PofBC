"""Small ctypes adapter for the system libpotrace; returns editable Bezier paths."""
import ctypes as C
import ctypes.util
import numpy as np
class Point(C.Structure):
    _fields_=[('x',C.c_double),('y',C.c_double)]
class Curve(C.Structure):
    _fields_=[('n',C.c_int),('tag',C.POINTER(C.c_int)),('c',C.POINTER(Point*3))]
class Path(C.Structure):pass
Path._fields_=[('area',C.c_int),('sign',C.c_int),('curve',Curve),('next',C.POINTER(Path)),('childlist',C.POINTER(Path)),('sibling',C.POINTER(Path)),('priv',C.c_void_p)]
class State(C.Structure):
    _fields_=[('status',C.c_int),('plist',C.POINTER(Path)),('priv',C.c_void_p)]
class Bitmap(C.Structure):
    _fields_=[('w',C.c_int),('h',C.c_int),('dy',C.c_int),('map',C.POINTER(C.c_ulong))]
class Param(C.Structure):
    _fields_=[('turdsize',C.c_int),('turnpolicy',C.c_int),('alphamax',C.c_double),('opticurve',C.c_int),('opttolerance',C.c_double)]
lib=C.CDLL(ctypes.util.find_library('potrace'))
lib.potrace_param_default.restype=C.POINTER(Param)
lib.potrace_param_free.argtypes=[C.POINTER(Param)]
lib.potrace_trace.argtypes=[C.POINTER(Param),C.POINTER(Bitmap)]
lib.potrace_trace.restype=C.POINTER(State)
lib.potrace_state_free.argtypes=[C.POINTER(State)]
def trace(mask,turdsize=2,alphamax=1.0,tolerance=.2,scale=1):
    mask=np.asarray(mask,dtype=np.uint8)
    h,w=mask.shape; bits=C.sizeof(C.c_ulong)*8;dy=(w+bits-1)//bits
    pad=np.zeros((h,dy*bits),np.uint8);pad[:,:w]=mask
    packed=np.ascontiguousarray(np.packbits(pad,axis=1).view('>u8').astype(np.uint64))
    bitmap=Bitmap(w,h,dy,packed.ctypes.data_as(C.POINTER(C.c_ulong)))
    param=lib.potrace_param_default();param.contents.turdsize=turdsize;param.contents.alphamax=alphamax;param.contents.opticurve=1;param.contents.opttolerance=tolerance
    result=lib.potrace_trace(param,C.byref(bitmap))
    if result.contents.status!=0: raise RuntimeError('Potrace failed')
    paths=[];p=result.contents.plist
    def xy(pt):return f'{pt.x/scale:.3f},{pt.y/scale:.3f}'
    while p:
        cr=p.contents.curve
        d='M'+xy(cr.c[cr.n-1][2])
        for j in range(cr.n):
            if cr.tag[j]==2: d+='L'+xy(cr.c[j][1])+'L'+xy(cr.c[j][2])
            else: d+='C'+xy(cr.c[j][0])+' '+xy(cr.c[j][1])+' '+xy(cr.c[j][2])
        d+='Z'
        paths.append({'d':d,'area':p.contents.area/(scale*scale),'sign':p.contents.sign,'segments':cr.n})
        p=p.contents.next
    lib.potrace_state_free(result);lib.potrace_param_free(param)
    return paths
if __name__=='__main__':
    a=np.zeros((20,20),np.uint8);a[3:17,4:16]=1;a[6:10,7:12]=0
    print(trace(a))
