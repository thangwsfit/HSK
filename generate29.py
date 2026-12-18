from pathlib import Path
import json
rows=[x.split('|') for x in Path('lessons29.tsv').read_text().splitlines()]
assert len(rows)==100 and all(len(r)==7 for r in rows)
out=[]
for i,(lv,title,zh,py,vi,grammar,vocab) in enumerate(rows):
    lv=int(lv)
    words=[dict(zip(('hanzi','pinyin','meaning'),w.split('~'))) for w in vocab.split('/')]
    assert len(words)==3 and len(set(w['meaning'] for w in words))==3
    assert all(w['hanzi'] in zh for w in words)
    # Alternative meanings from other examples at the same level, not random unrelated words.
    other=[rows[(i//10)*10+(i+j)%10][4] for j in (1,3)]
    opts=[vi,*other]
    assert len(set(opts))==3
    out.append(dict(level=lv,title=title,skill='Phát âm · đối chiếu' if lv==0 else 'Đọc hiểu · ngữ pháp',content=grammar,chinese=zh,pinyin=py,translation=vi,words=words,grammar=grammar,practice='Nghe chậm, đọc từng tiếng và đối chiếu Pinyin, sau đó đọc lại không nhìn phiên âm.' if lv==0 else 'Đọc câu, gạch chân cấu trúc đã học, nói lại nghĩa bằng tiếng Việt rồi tự đặt một câu mới.',drill=['Chọn nghĩa đúng của ví dụ.',opts,0,grammar+' Nghĩa: '+vi]))
Path('data/lessons-v29.js').write_text('window.HSK29_EXTRA='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
