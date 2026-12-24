# Robustness grid and 1972-2026 stress test for the growth book.
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from growth_backtest import *
print('--- robustness of 70% QLD trend / 30% UGL trend')
def cb(n,q,off=0,ul='UGL'):
    u=lambda s:(p[s]>sma(p[s],n)).astype(float)
    W=pd.DataFrame({'QLD':q*u('QQQ'),'UGL':(1-q)*u('GLD')}); m=me if not off else me.shift(off,fill_value=False)
    return W[m.values]
for n in(100,150,200,250):
    print(n,[ (q,*(round(100*st(run(cb(n,q)))[k],1) for k in('CAGR','MDD'))) for q in(.5,.6,.7,.8,1)])
print('trade day offset',[(o,*(round(100*st(run(cb(200,.7,o)))[k],1) for k in('CAGR','MDD'))) for o in(0,5,10,15)])
print('cost 0.2%/side',round(100*st(run(cb(200,.7),.002))['CAGR'],1))
g=run(cb(200,.7)); y=((1+g).groupby(g.index.year).prod()-1)['2009':] if False else (1+g['2009':]).groupby(g['2009':].index.year).prod()-1; print((y*100).round(1).to_dict())
q=run(const({'QQQ':1})); 
# long history, monthly averages, S&P in place of Nasdaq
d=pd.read_csv(D+'sp500_monthly.csv',index_col=0,parse_dates=True); au=pd.read_csv(D+'gold_monthly.csv',index_col=0); au.index=pd.to_datetime(au.index); 
d['au']=au.Price; d['div']=d.Dividend.where(d.Dividend>0).ffill(); d=d['1968':'2026-11']; 
rs=d.SP500.pct_change()+d['div']/12/d.SP500.shift(1); ra=d.au.pct_change(); lr=d['Long Interest Rate']/100; cash=(lr-.015).clip(lower=0)/12; fee=.009/12
two=lambda x:2*x-cash-.005/12-fee
us=(d.SP500>d.SP500.rolling(10).mean()).astype(float); ug=(d.au>d.au.rolling(10).mean()).astype(float)
def mix(q,lag): a,b=us.shift(lag)*q,ug.shift(lag)*(1-q); return (a*two(rs)+b*two(ra)+(1-a-b)*cash)['1972':].fillna(0)
def ms(x): e=(1+x).cumprod(); y=(1+x).groupby(x.index.year).prod()-1; return f"CAGR {100*(e.iloc[-1]**(12/len(x))-1):.1f} MDD {100*(e/e.cummax()-1).min():.1f} worst {100*y.min():.1f} yrs>=20 {(y>=.2).sum()}/{len(y)} neg {(y<0).sum()}"
for nm,x in(('S&P hold',rs['1972':]),('2x S&P hold',two(rs)['1972':]),('70/30 lag1 (flattered)',mix(.7,1)),('70/30 lag2 (cautious)',mix(.7,2)),('100% 2x S&P trend lag2',mix(1,2))):
    print(nm,ms(x)); print('   ',{f"{a}s":ms(x[str(a):str(a+9)]).split(' MDD')[0][5:] for a in(1972,1980,1990,2000,2010,2020)})
x=mix(.7,2); print('2000-2008 cautious',ms(x['2000':'2008']))
for s in('QQQ','GLD'): print(s,'last',r.index[-1].date(),'above 200d' if p[s].iloc[-1]>sma(p[s],200).iloc[-1] else 'below 200d',round(100*(p[s].iloc[-1]/sma(p[s],200).iloc[-1]-1),2))
