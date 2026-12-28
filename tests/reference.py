"""All legal orders. Independent propagation and vectorized derivative bracketing."""
import itertools,json,subprocess,tempfile
from pathlib import Path
import numpy as np
from scipy.linalg import expm

cfg=json.loads(Path('examples/startup.json').read_text())
orders=np.array([p for p in itertools.permutations(range(8))
                 if all(p.index(i)<p.index(j) for i,j in cfg['before'])])
assert len(orders)==2520
def check(g,d):
    M=np.array([[-g-.4,g],[g/3,-g/3]])
    z=np.zeros((len(orders),2))
    sample=best=0.
    for i in range(8):
        z[:,0]+=np.array(cfg['heat'])[orders[:,i]]
        sample=max(sample,z[:,1].max())
        hi=np.full(len(z),100. if i==7 else d)
        lo=hi*0
        # Batched diagonalisation of a symmetric similarity transform
        scale=np.sqrt([1,3])
        w,V=np.linalg.eigh(scale[:,None]*M/scale)
        def at(t):
            return (((z*scale)@V)*np.exp(t[:,None]*w))@V.T/scale
        if i==7: assert np.all(at(hi)[:,0]<at(hi)[:,1])
        for _ in range(48):
            mid=(hi+lo)/2
            hot,cold=at(mid).T
            lo,hi=np.where(hot>cold,mid,lo),np.where(hot>cold,hi,mid)
        best=max(best,at(lo)[:,1].max())
        z=z@expm(M*d).T
    with tempfile.TemporaryDirectory() as tmp:
        path=Path(tmp)/'cfg.json'
        path.write_text(json.dumps(dict(cfg,G=g,gap=d)))
        a=json.loads(subprocess.check_output(['node','src/cli.js',path]))['exact']
    error=abs(best-a['value'])
    assert error<1e-10 and abs(sample-a['sampled'])<1e-10
    return dict(G=g,gap=d,peak_K=best,error_K=error,sample_K=sample)
print(json.dumps(dict(orders=len(orders),cases=[check(g,d) for g,d in
    [(.6,.7),(.54,.7),(.66,.7),(.6,1.4),(.05,.1),(2.,4.)]]),indent=2))
