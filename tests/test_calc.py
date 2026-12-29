"""계산기 로직 회귀 테스트 (QuickJS + mock DOM). 실행: python3 tests/test_calc.py (pip install quickjs 필요)"""
import os, sys, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
try:
    import quickjs
except ImportError:
    print("quickjs 없음 — 건너뜀"); sys.exit(0)

def new_ctx(search=""):
    ctx = quickjs.Context()
    ctx.eval("var window = this;")
    mock = open(os.path.join(HERE, "mock_dom.js"), encoding="utf-8").read()
    if search:
        mock = mock.replace('search: ""', 'search: "%s"' % search)
    ctx.eval(mock)
    ctx.eval(open(os.path.join(ROOT, "assets", "data.js"), encoding="utf-8").read())
    ctx.eval(open(os.path.join(ROOT, "assets", "calc.js"), encoding="utf-8").read())
    return ctx

def text(ctx):
    return ctx.eval('plain(registry["result"].innerHTML)').replace(",", "")

ok = 0
def check(cond, msg):
    global ok
    if not cond:
        print("FAIL:", msg); sys.exit(1)
    ok += 1

# A: 정가 합계 57,400 → 최적 55,725 (유독Pick 13,900 + 유독 넷플 12,825 + ChatGPT 29,000)
c = new_ctx()
c.eval("setSvc('youtube','premium'); setSvc('netflix','std'); setSvc('chatgpt','plus');")
t = text(c); check("57400원" in t and "55725원" in t and "1675원" in t, "A " + t[:200])

# B: 티빙+웨이브 스탠다드 + 유튜브 프리미엄 → T우주패스 티빙&웨이브 13,900 + 유독Pick 13,900 = 27,800
c = new_ctx(); c.eval("setSvc('youtube','premium'); setSvc('tving','std'); setSvc('wavve','std');")
t = text(c); check("27800원" in t and "11500원" in t, "B " + t[:200])

# C: SKT 베스트109 + 넷플 스탠다드 + 티빙 스탠다드 → 1,000 + 12,500 = 13,500
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='skt'; fire('carrier','change'); var p=registry['plan']; p.value='best109'; fire('plan','change'); setSvc('netflix','std'); setSvc('tving','std');")
t = text(c); check("13500원" in t and "1000원/월" in t, "C " + t[:200])

# E: 디즈니+티빙+웨이브 스탠다드 → 트리오 번들 21,500
c = new_ctx(); c.eval("setSvc('disney','std'); setSvc('tving','std'); setSvc('wavve','std');")
t = text(c); check("21500원" in t and "14400원" in t, "E " + t[:200])

# 카드: 유튜브 프리미엄 단독 + 삼성 iD SELECT ON 60만 → 14,900 - 7,450 = 7,450
c = new_ctx(); c.eval("var k=registry['card']; k.value='select60'; fire('card','change'); setSvc('youtube','premium');")
t = text(c); check("7450원" in t and "카드 할인" in t and "1675원" not in t, "card " + t[:240])

# 공유 URL 왕복
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='lgu'; fire('carrier','change'); var p=registry['plan']; p.value='plus130'; fire('plan','change'); setSvc('netflix','prem'); setSvc('youtube','lite'); setSvc('tving','basic'); var k=registry['card']; k.value='zplay60'; fire('card','change');")
url = c.eval('registry["share-url"].value'); token = url.split("?s=")[1]
c2 = new_ctx("?s=" + token)
check(c2.eval('registry["share-url"].value').split("?s=")[1] == token, "share roundtrip")
check("19700원" in text(c2), "share result " + text(c2)[:200])

# ---- 2026-12-30 감사 회귀 케이스 ----
# F: 카드 한도 — 유튜브 프리미엄 + 넷플릭스 스탠다드 + 티빙 스탠다드 + 삼성 iD SELECT ON 30만(50%·한도 5,000)
#    실제 최적: 넷플릭스만 카드 8,500 + 유튜브 유독Pick 13,900 + 티빙 T우주 12,500 = 34,900, 항목별 합계 = KPI
c = new_ctx()
c.eval("var k=registry['card']; k.value='select30'; fire('card','change'); setSvc('youtube','premium'); setSvc('netflix','std'); setSvc('tving','std');")
t = text(c)
html = c.eval('registry["result"].innerHTML')
m = re.search(r'<ul class="res-list">(.*?)</ul>', html, re.S)
rows = [int(x) for x in re.findall(r'(\d+)원/월', re.sub(r'<[^>]+>', ' ', m.group(1)).replace(',', ''))]
check("34900원" in t and "41900원" in t and len(rows) == 3 and sum(rows) == 34900, "card cap " + t[:300] + " rows=" + str(rows))

# G: KT 초이스130 + 넷플릭스 프리미엄 → 스탠다드에서 변경 +3,500
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='kt'; fire('carrier','change'); var p=registry['plan']; p.value='choice130'; fire('plan','change'); setSvc('netflix','prem');")
t = text(c); check("3500원" in t and "10000원" not in t, "choice130 netflix prem " + t[:240])

# H: LG U+ 플러스플랜130 + 유튜브 프리미엄 → 본인 부담 4,000
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='lgu'; fire('carrier','change'); var p=registry['plan']; p.value='plus130'; fire('plan','change'); setSvc('youtube','premium');")
t = text(c); check("4000원" in t and "13900원" not in t, "plus130 youtube prem " + t[:240])

# I: KT 초이스90 디즈니+ 프리미엄 +4,000 / 넷플릭스 프리미엄 +10,000
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='kt'; fire('carrier','change'); var p=registry['plan']; p.value='choice90'; fire('plan','change'); setSvc('disney','prem');")
t = text(c); check("4000원" in t, "choice90 disney prem " + t[:240])
c = new_ctx(); c.eval("var x=registry['carrier']; x.value='kt'; fire('carrier','change'); var p=registry['plan']; p.value='choice90'; fire('plan','change'); setSvc('netflix','prem');")
t = text(c); check("10000원" in t, "choice90 netflix prem " + t[:240])

# J: 연간 결제 반영 — Claude Pro 연 $200(295,460/12=24,622), Perplexity Pro 연 $200(24,622), Google AI Plus 400GB 연 75,000(6,250)
c = new_ctx(); c.eval("var a=registry['opt-annual']; a.checked=true; fire('opt-annual','change'); setSvc('claude','pro');")
t = text(c); check("24622원" in t and "연간 결제" in t, "annual claude " + t[:240])
c = new_ctx(); c.eval("var a=registry['opt-annual']; a.checked=true; fire('opt-annual','change'); setSvc('perplexity','pro');")
t = text(c); check("24622원" in t and "연간 결제" in t, "annual perplexity " + t[:240])
c = new_ctx(); c.eval("var a=registry['opt-annual']; a.checked=true; fire('opt-annual','change'); setSvc('gemini','aiplus400');")
t = text(c); check("6250원" in t and "연간 결제" in t, "annual gemini " + t[:240])

print("OK —", ok, "checks passed")
