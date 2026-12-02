"""배포 전에 한 번 실행: python3 tools/stamp.py
index.html, trip.html 안의 assets/*.js, *.css 주소 뒤에 ?v=<파일 내용 해시>를 붙인다.
파일이 바뀌면 주소가 바뀌므로 휴대폰에 남은 예전 파일이 쓰이지 않는다."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
def h(p): return hashlib.sha256((root / p).read_bytes()).hexdigest()[:10]
for page in ['index.html', 'trip.html']:
    f = root / page; t = f.read_text(encoding='utf-8')
    t2 = re.sub(r'((?:src|href)=")(assets/[\w./-]+\.(?:js|css))(?:\?v=[0-9a-f]+)?(")', lambda m: f'{m.group(1)}{m.group(2)}?v={h(m.group(2))}{m.group(3)}', t)
    f.write_text(t2, encoding='utf-8'); print(page, 'stamped', len(re.findall(r'\?v=[0-9a-f]{10}', t2)), 'assets')
