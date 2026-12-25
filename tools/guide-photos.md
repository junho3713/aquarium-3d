# 생물 도감 사진 다시 찍기

수족관의 실제 관찰 지점을 차례로 촬영해 도감 카드용 WebP 한 장을 만듭니다. 촬영 서버는 이 컴퓨터의 `127.0.0.1`에서만 열립니다. 촬영용 코드는 메모리에서만 빌드하며 서버에는 업로드나 파일 쓰기 기능이 없습니다.

## 촬영과 검토

1. 처음이라면 프로젝트 루트에서 `npm install`로 개발 의존성까지 설치합니다. 이어서 `node tools/guide-photos.cjs`를 실행합니다.
2. 터미널에 나온 주소를 WebGL 2와 WebP 저장을 지원하는 브라우저에서 엽니다. 포트는 실행할 때마다 달라질 수 있습니다. 촬영 중에는 이 탭을 화면에 띄워 둡니다.
3. 사진 위에 마우스를 올려 생물 이름과 관찰 지점 ID를 확인합니다. 전체 장수가 도감의 관찰 지점 수와 일치하는지 확인합니다. 사진 수가 6의 배수가 아니면 마지막 줄에 빈칸이 생깁니다.
4. 촬영이 끝나면 **WebP 다운로드**를 눌러 `observations-preview.webp`를 프로젝트 밖의 다운로드 폴더에 저장합니다. 터미널에서 `Ctrl+C`로 서버를 종료합니다.

## 입구 표지 다시 찍기

같은 서버가 표시하는 두 번째 주소(`/?cover`)를 열면 밝은 바다를 지나는 고래상어를 1920 × 1080 px로 촬영합니다. **WebP 다운로드**로 저장한 `entrance-preview.webp`를 검토한 뒤 `docs/assets/entrance.webp`로 복사합니다. `docs/index.html`의 미리 불러오기 링크와 가로·세로 화면 배경에서 `entrance.webp?v=…`의 버전을 모두 같은 값으로 올립니다.

## 구도 조정

[guide-photos.js](./guide-photos.js)의 `shots`에서 관찰 지점 ID별로 `[장면 시각(초), 확대 배율, 중심 X, 중심 Y]`를 정합니다. 처음부터 다시 실행하면 변경한 설정이 반영됩니다.

- 기본값은 `[0, 1, 0.5, 0.5]`입니다. 좌상단이 `(0, 0)`, 우하단이 `(1, 1)`입니다.
- `[3, 2, 0.6, 0.4]`는 3초 시점에서 중심을 오른쪽 위로 옮겨 두 배 확대합니다. 잘라낼 영역이 원본을 벗어나면 해당 ID에서 촬영이 멈춥니다.
- [animal-index.js](../src/animal-index.js)의 `animals` 순서가 카드 순서입니다. [field-guide.js](../src/field-guide.js)와 같은 6열로 배치합니다. 한 칸은 288 × 192 px이고 60장일 때 전체 크기는 1728 × 1920 px입니다.
- 장면 초기화 코드를 바꾼 뒤 `Check the guide camera hook` 오류가 나면 [guide-photos.cjs](./guide-photos.cjs)의 두 `patch` 호출을 [ocean.js](../src/ocean.js)에 맞게 갱신합니다.

## 확인한 사진을 사이트에 반영하기

1. 내려받은 파일에서 생물이 가려지거나 잘린 곳이 없는지 확인한 뒤 직접 `docs/assets/observations.webp`로 복사합니다.
2. `docs/guide.css`의 `observations.webp?v=…`와 `docs/index.html`의 `guide.css?v=…`에 붙은 버전 번호를 각각 올립니다. 두 경로 모두 갱신해야 방문자의 브라우저가 새 사진을 불러옵니다.
3. 카드 수나 순서가 달라졌다면 `tests/animal-index.mjs`의 예상 목록과 개수도 확인합니다. `node --test tests/animal-index.mjs`로 이미지 해상도, 카드 순서, 관찰 지점 연결을 검사합니다.
4. 장면이나 도감 소스까지 바꿨다면 `npm run build`로 배포용 장면을 갱신하고 `docs/index.html`의 `scene.js?v=…` 버전도 바꿉니다. 일반 도감 화면에서 카드 이름과 사진이 맞는지 확인합니다.
