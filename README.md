# jinukchoi.com — GitHub Pages 버전

Squarespace 사이트를 같은 디자인으로 다시 만든 정적 사이트입니다. 서버나 빌드 과정 없이 이 폴더를 그대로 GitHub에 올리면 됩니다.

## 1. 이미지와 CV PDF 받기 (처음 한 번, Squarespace 해지 전에)

이미지 65개와 CV PDF 2개는 아직 Squarespace 서버에 있습니다. 아래 파일을 실행하면 `images/`와 `s/` 폴더로 내려받습니다.

- **Windows**: `download-assets.bat` 더블클릭
- **Mac**: `download-assets.command` 더블클릭. 차단되면 우클릭 → 열기, 또는 터미널에서 `bash download-assets.command`

마지막 줄에 `Done. All files downloaded.`가 나오면 끝입니다. `FAIL`이 보이면 한 번 더 실행하세요.

그다음 `index.html`을 더블클릭해서 내 컴퓨터에서 먼저 확인할 수 있습니다.

## 2. GitHub에 올리기

1. github.com에서 **New repository** → 이름은 자유(예: `jinukchoi.com`), **Public** 선택 → Create.
2. 저장소 화면의 **uploading an existing file**을 누르고, 이 폴더 **안의 내용물 전부**(폴더 자체가 아니라 안에 든 파일과 폴더)를 끌어다 놓은 뒤 **Commit changes**.
3. **Settings → Pages** → Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 두고 Save.
4. 1~2분 뒤 `https://<GitHub아이디>.github.io/<저장소이름>/`에서 열립니다.

## 3. jinukchoi.com 도메인 연결

순서가 중요합니다. GitHub 설정을 먼저 하고 DNS를 나중에 바꿉니다.

1. **Settings → Pages → Custom domain**에 `jinukchoi.com` 입력 → Save.
2. 도메인 관리 화면(Squarespace에서 산 도메인이면 Domains → DNS Settings)에서 기존 Squarespace 레코드를 지우고 아래를 추가합니다.

   | 종류 | 호스트 | 값 |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | `<GitHub아이디>.github.io` |

3. 반영되면(최대 24시간) 같은 화면에서 **Enforce HTTPS**를 체크합니다.
4. jinukchoi.com이 새 사이트로 열리는 것을 확인한 **뒤에** Squarespace 웹사이트 구독을 해지합니다. 도메인을 Squarespace에서 구매했다면 도메인 등록은 유지하거나 다른 등록업체로 이전해야 합니다.

기존 주소(`/emptycan`, `/hairuniverse`, `/beyondtheline`, `/reel`, `/about`, `/s/…pdf`)는 그대로 유지됩니다.

## 4. 내용 수정하기

- **텍스트**: 해당 `.html` 파일을 메모장이나 VS Code로 열어 고칩니다. 문단 안의 공백은 화면에 그대로 나오므로 `<p>…</p>` 한 줄 안에서만 고치세요.
- **이미지 교체**: `images/` 안의 파일을 같은 이름으로 덮어씁니다.
- **방문자 통계**: 각 `.html` 맨 아래(`</body>` 바로 위)의 `<!-- Cloudflare Web Analytics -->` 한 줄입니다. 숫자는 Cloudflare에 로그인해 Web Analytics 화면에서 봅니다. 통계를 끄려면 7개 파일에서 이 줄을 지웁니다.
- **인스타그램 링크**: 메뉴 맨 오른쪽의 아이콘(휴대폰 메뉴에서는 `Instagram` 글자)입니다. 아이콘 파일은 `images/instagram.png`(검정, 배경 투명)이고, 크기는 `css/style.css`의 `.nav-ig img`에서 바꿉니다. 주소를 바꾸려면 7개 `.html` 파일에서 `instagram.com/jinuk517`을 모두 바꿉니다.
- **홈의 연도·상영시간**: 포스터 아래 오른쪽의 `2025 · 8 min`은 `index.html`의 `2025<span class="rt"> · 8 min</span>` 부분입니다. 숫자만 바꾸면 됩니다.
- **스틸 추가·삭제**: 스틸은 격자(PC 3칸, 휴대폰 2칸)로 한 번에 보입니다. `g-grid` 안의 `<a class="g-cell" …>` 한 줄이 스틸 한 장입니다. 추가하려면 한 줄을 복사해 파일 이름만 바꾸고, 빼려면 그 줄을 지웁니다. `href`와 `1500w` 앞은 큰 이미지(`images/…/still-10.jpg`), `src`와 `720w` 앞은 격자용 작은 이미지(`images/…/thumbs/still-10.jpg`, 가로 720px)입니다. 스틸 수가 홀수이면 `g-grid odd`, 짝수이면 `g-grid`로 적습니다(휴대폰에서 홀수일 때 첫 장을 크게 보여 줄을 맞춥니다). Beyond the Line은 12장 중 1·3·12번을 빼서 9장만 보입니다(파일 번호는 그대로).
- **영상 교체**: `<iframe src="https://player.vimeo.com/video/숫자">`의 숫자만 바꿉니다.
- **배치**: 각 블록의 `--d`(데스크톱, 14칸)와 `--m`(모바일, 8칸) 값이 `행/시작열/행+1/끝열`입니다. 행 높이는 내용에 맞춰 자동으로 정해집니다.
- **간격**: 블록 위쪽 간격은 클래스로 정합니다. `d-gs`/`m-gs`는 섹션 간격, `d-gh`/`m-gh`는 제목 아래 간격, `d-gp`/`m-gp`는 문단 간격, `d-gm`/`m-gm`는 영상·스틸 사이 간격입니다. 실제 크기는 `css/style.css` 위쪽의 `--gap-s`, `--gap-h`, `--gap-p`, `--gap-m`, `--gap-l`(상영 목록 줄 간격) 값 하나씩만 바꾸면 사이트 전체에 적용됩니다.
- **색**: `css/style.css` 맨 위의 `--bg`(바탕), `--fg`(글씨) 두 값이 사이트 전체 색입니다. 지금은 흰 바탕(`#fff`)에 검은 글씨(`#000`)입니다. 바탕을 다른 색으로 바꾸면 `--bg-clear`도 같은 색의 투명 값으로 맞춰 주세요(검은 바탕이면 `rgba(0, 0, 0, 0)`).
- **전체 폭(PC)**: `css/style.css` 위쪽의 `--wide` 값이 제목~메뉴 폭이자 포스터·영상 폭입니다. `760px`을 바꾸면 사이트 전체 폭이 바뀝니다(항상 가로 가운데 정렬).
- **상영 목록**: `<div class="cols">` 안에 `<p class="sqsrte-small">…</p>` 한 줄을 추가하면 됩니다. PC에서는 자동으로 2단으로 나뉩니다.
- **공유 미리보기**: 카카오톡·SNS에 주소를 붙였을 때 뜨는 이미지는 `images/share/` 안의 파일(1200×630)입니다. 같은 이름으로 덮어쓰면 바뀝니다. 설명 문구는 각 `.html` 위쪽의 `description`, `og:description`, `twitter:description` 세 곳입니다.
- **탭 아이콘**: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` 세 파일입니다.
- **이전/다음 작품 링크**: 작품 페이지 맨 아래 `pager-row` 안의 링크입니다. 작품을 추가하면 앞뒤 페이지의 링크도 함께 고쳐야 합니다.
- **Trailer / Full Film 전환**: Empty Can, Hair Universe, Beyond the Line은 영상 자리가 하나이고, 그 위의 `<p class="vtabs …">` 안 링크를 누르면 영상이 바뀝니다. 각 링크의 `data-src`가 영상 주소, `data-ratio`가 화면 비율, `href`는 Vimeo·YouTube의 원래 페이지 주소입니다. 처음에 보이는 영상은 바로 아래 `<iframe src="…">`의 주소입니다. 주소 끝에 `#film`을 붙이면(예: `jinukchoi.com/emptycan#film`) 본편이 선택된 상태로 열립니다.
- **홈 포스터 클립**: PC에서 포스터에 마우스를 올리면 `video/` 폴더의 무음 영상(480×720)이 포스터 위에서 재생됩니다. 같은 이름의 `.mp4`로 덮어쓰면 바뀌고, `index.html`의 `data-clip="video/….mp4?v=…"`에서 `?v=` 뒤 글자를 아무 값으로나 바꾸면 방문자에게 새 파일이 바로 보입니다. 휴대폰에서는 재생되지 않습니다.
- **스틸 크게 보기**: 격자의 스틸을 누르면 화면 가득 열립니다. `g-grid` 안의 목록을 그대로 쓰므로 따로 고칠 것은 없습니다.

GitHub 저장소에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 1~2분 안에 사이트에 반영됩니다.

## 폴더 구성

```
index.html, emptycan.html, hairuniverse.html, beyondtheline.html, reel.html, about.html, 404.html
css/style.css        디자인 전체
js/site.js           모바일 메뉴, 영상 전환, 포스터 클립, 스틸 크게 보기, 메뉴 폭에 맞춘 정렬
favicon.ico 외 2개    브라우저 탭 아이콘
images/share/        공유 미리보기 이미지
fonts/               Almarai, Libre Baskerville (오픈 라이선스, 사이트에 포함)
images/, s/          1번 단계에서 채워지는 이미지와 CV PDF
sitemap.xml, robots.txt   검색 엔진용 페이지 목록 (페이지를 추가하면 sitemap.xml에도 한 줄 추가)
```
