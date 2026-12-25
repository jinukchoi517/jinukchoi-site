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

## 4. About 페이지의 문의 폼

정적 사이트에는 폼을 받아 줄 서버가 없습니다. 지금은 **Send를 누르면 방문자의 메일 앱이 열리고** 받는 사람(jinukchoi517@gmail.com), 제목, 내용이 채워집니다.

Squarespace처럼 사이트 안에서 바로 전송되게 하려면 Formspree 같은 폼 서비스에 가입해 받은 주소를 `about.html`의 `data-endpoint=""` 안에 넣으면 됩니다.

```html
<form class="contact-form" data-endpoint="https://formspree.io/f/여기에_ID" ...>
```

## 5. 내용 수정하기

- **텍스트**: 해당 `.html` 파일을 메모장이나 VS Code로 열어 고칩니다. 문단 안의 공백은 화면에 그대로 나오므로 `<p>…</p>` 한 줄 안에서만 고치세요.
- **이미지 교체**: `images/` 안의 파일을 같은 이름으로 덮어씁니다.
- **스틸 추가**: `g-main` 안에 `<img data-src="images/…">` 한 줄, `g-track` 안에 `<img src="images/…/thumbs/…">` 한 줄을 추가합니다.
- **영상 교체**: `<iframe src="https://player.vimeo.com/video/숫자">`의 숫자만 바꿉니다.
- **배치**: 각 블록의 `--d`(데스크톱, 24칸)와 `--m`(모바일, 8칸) 값이 `시작행/시작열/끝행/끝열`입니다. Squarespace 편집기의 격자와 같은 숫자입니다. 페이지 전체 행 수는 `--rd`, `--rm`입니다.

GitHub 저장소에서 파일을 열고 연필 아이콘으로 고친 뒤 Commit하면 1~2분 안에 사이트에 반영됩니다.

## 폴더 구성

```
index.html, emptycan.html, hairuniverse.html, beyondtheline.html, reel.html, about.html, 404.html
css/style.css        디자인 전체
js/site.js           모바일 메뉴, 스틸 갤러리, 문의 폼
fonts/               Almarai, Libre Baskerville (오픈 라이선스, 사이트에 포함)
images/, s/          1번 단계에서 채워지는 이미지와 CV PDF
```
