# Candidate strategies for a 20% a year paper book. Signals use the close, trades happen one day later.
import pandas as pd,numpy as np
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'long','')
r=pd.read_csv(D+'etf_total_returns.csv',index_col=0); r.index=pd.to_datetime(r.index)
for a,b,m in(('SSO','SPY',2),('UPRO','SPY',3),('QLD','QQQ',2),('TQQQ','QQQ',3)):
    bad=(r[a]-m*r[b]).abs()>.08; n=int(bad.sum()); 
    if n: print('fixed',a,n,list(r.index[bad].strftime('%Y-%m-%d'))[:6])
    r.loc[bad,a]=m*r.loc[bad,b]
first={c:r[c].first_valid_index() for c in r}; r=r.fillna(0); p=(1+r).cumprod()
idx=p.index; me=pd.Series(idx,index=idx).groupby(idx.to_period('M')).transform('max')==idx
def run(W,cost=.0003):   # W: target weights decided at close t, held from close t+1
    W=W.reindex(idx).ffill().fillna(0).shift(2).fillna(0) if False else W.reindex(idx).ffill().fillna(0)
    H=W.shift(2).fillna(0); g=(H*r[W.columns]).sum(axis=1)+(1-H.sum(axis=1))*r['SHY']
    return g-cost*H.diff().abs().sum(axis=1)
def st(g,a='2009-01-01',b='2027'):
    g=g[a:b]; e=(1+g).cumprod(); y=(1+g).groupby(g.index.year).prod()-1; n=len(g)/252
    ro=e.pct_change(756).dropna()
    return dict(CAGR=e.iloc[-1]**(1/n)-1,MDD=(e/e.cummax().clip(lower=1)-1).min(),Vol=g.std()*252**.5,Sharpe=(g-r.SHY[g.index]).mean()/g.std()*252**.5,Worst=y.min(),yrs20=f"{(y>=.2).sum()}/{len(y)}",neg=(y<0).sum(),min3y=((1+ro.min())**(1/3)-1) if len(ro) else np.nan)
def const(w): return pd.DataFrame(w,index=idx)[lambda d:me] if False else pd.DataFrame({k:[v]*len(idx) for k,v in w.items()},index=idx)
sma=lambda s,n:s.rolling(n).mean(); mon=lambda W:W[me.values]
up={s:(p[s]>sma(p[s],200)).astype(float) for s in p}
mom={s:p[s]/p[s].shift(252)-1 for s in p}
C={}
C['SPY hold']=const({'SPY':1}); C['QQQ hold']=const({'QQQ':1}); C['QLD hold (2x)']=const({'QLD':1}); C['60/40']=const({'SPY':.6,'IEF':.4})
for a,b in(('SPY','SSO'),('QQQ','QLD'),('SPY','UPRO'),('QQQ','TQQQ'),('QQQ','QQQ')):
    C[f'{b} if {a}>200d, monthly']=mon(pd.DataFrame({b:up[a]})); 
C['QLD if QQQ>200d, daily']=pd.DataFrame({'QLD':up['QQQ']})
# dual momentum
g=pd.DataFrame(0.,index=idx,columns=['SPY','EFA','IEF']); risk=mom['SPY']>(p.SHY/p.SHY.shift(252)-1); us=mom['SPY']>=mom['EFA']
g.loc[risk&us,'SPY']=1; g.loc[risk&~us,'EFA']=1; g.loc[~risk,'IEF']=1; C['Dual momentum']=mon(g)
C['UPRO55/TMF45']=const({'UPRO':.55,'TMF':.45})
def vt(under,lev,tgt,cap,filt=True):
    v=r[under].rolling(20).std()*252**.5; k=(tgt/v).clip(upper=cap)/2
    return mon(pd.DataFrame({lev:(k*(up[under] if filt else 1))}))
for tg in(.2,.25,.3): C[f'QLD vol-target {int(tg*100)}% + trend']=vt('QQQ','QLD',tg,2)
def combo(q,gl,bd,ql='QLD',filtg=True):
    return mon(pd.DataFrame({ql:q*up['QQQ'],'UGL' if gl>0 else 'GLD':gl*up['GLD'],'IEF':bd+0*up['GLD'],}))
C['70% QLD trend + 30% UGL trend']=combo(.7,.3,0); C['60 QLD tr/20 UGL tr/20 IEF']=combo(.6,.2,.2); C['50 QLD tr/50 UGL tr']=combo(.5,.5,0)
C['50% TQQQ trend + 50% UGL trend']=combo(.5,.5,0,'TQQQ')
b=pd.DataFrame({'QLD':mom['QQQ']*up['QQQ'],'SSO':mom['SPY']*up['SPY'],'UGL':mom['GLD']*up['GLD']}); best=(b.rank(axis=1,ascending=False,method='first')<=1)&(b>0); C['Best of QLD/SSO/UGL by 12m mom+trend']=mon(best.astype(float))
if __name__=='__main__':
    rows={}
    for k,W in C.items():
        g=run(W); a='2010-03-01' if any(x in W for x in('TQQQ','UPRO','TMF')) else '2009-01-02'
        s=st(g,a); s['09-17']=st(g,a,'2017-12-31')['CAGR']; s['18-26']=st(g,'2018-01-01')['CAGR']; s['2022']=(1+g['2022']).prod()-1; rows[k]=s
    pd.set_option('display.width',220); d=pd.DataFrame(rows).T
    for c in d: 
        if c not in('yrs20','neg','Sharpe'): d[c]=(d[c].astype(float)*100).round(1)
    d.Sharpe=d.Sharpe.astype(float).round(2); print(d.to_string())
