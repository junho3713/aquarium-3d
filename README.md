# 3D 아쿠아리움

[브라우저에서 바로 관람하기](https://junho3713.github.io/aquarium-3d/)

유리 터널 안에서 상어와 가오리, 열대어 떼를 만나고, 수중 유적과 먼 바다를 둘러보세요. Three.js와 WebGL 2로 구현한 가상 수족관입니다.

## 조작 방법

- 생물을 클릭하거나 터치하면 해당 개체의 크기와 특징을 볼 수 있습니다. Enter로 화면 가운데의 생물을 선택하고 Esc로 닫습니다.
- 휠이나 두 손가락으로 확대와 축소가 가능합니다. 키보드에서는 +와 -를 사용하고 0으로 배율을 되돌립니다.
- L 키 또는 조명 메뉴에서 주간, 노을, 야간을 선택합니다. 왼쪽 위의 생물 이름을 눌러도 도감이 열립니다.
- 관람 위치에서 백상아리를 고르면 세 마리 가운데 옆모습이 잘 보이는 개체가 지나가는 창으로 이동합니다. 다시 선택하면 그때의 위치와 방향을 반영합니다.
- M으로 물소리와 기포 소리를 켭니다. 혹등고래 구간에 가까워지면 고래 소리가 납니다. 브라우저에서 합성하며 처음에는 꺼져 있습니다. 물음표 버튼으로 조작법을 확인합니다.
- 드래그로 시선을 돌리고 WASD 또는 방향키로 걸어갑니다. 이동 중 Shift를 누르고 있으면 달립니다. 보행로 안에서 1.58m 눈높이로 걷습니다. 확대 시 최소 수직 시야각은 45도입니다.
- 모바일에서는 왼쪽 패드로 이동하고 나머지 화면을 드래그해 둘러봅니다.
- 하단의 관람 위치 메뉴에서 특정 생물이나 수중 유적으로 이동할 수 있습니다.
- G는 자동 산책, Space는 재생과 일시 정지, R은 처음 위치, F는 전체 화면입니다. 직접 움직이면 자동 산책이 끝납니다.

## 몸길이와 복원 기준

터널과 생물에 같은 미터 단위를 사용합니다. 도감의 크기는 장면 속 개체가 몸을 편 상태의 길이이며 가오리는 양 날개 너비입니다. 작은 물고기는 외형이 비슷한 무리 단위로 소개합니다. 아래 수치는 종의 평균이나 최대치가 아닌 장면 속 설정입니다.

- 범고래 7.6m, 혹등고래 13m와 16.6m, 흰긴수염고래 28.4m로 설정했습니다. [NOAA 범고래](https://www.fisheries.noaa.gov/species/killer-whale) · [혹등고래](https://www.fisheries.noaa.gov/national/outreach-and-education/fun-facts-about-wonderful-whales) · [흰긴수염고래](https://www.fisheries.noaa.gov/species/blue-whale)
- 블랙팁은 검은지느러미초상어를 기준으로 1.42~1.7m를 적용했습니다. [플로리다 자연사박물관의 종 설명](https://www.floridamuseum.ufl.edu/discover-fish/species-profiles/blacktip-reef-shark/)
- 메갈로돈 16m와 레비아탄 15.6m는 화석을 바탕으로 범위를 추정한 복원입니다. 체형, 피부색, 무늬와 움직임에는 상상이 들어갔습니다. [메갈로돈 체형 연구](https://www.palaeo-electronica.org/content/2024/5079-megalodon-body-form) · [리비아탄 멜빌레이 화석 연구](https://museohn.unmsm.edu.pe/docs/pub_pv/Lambert_et_al_2010_giant_sperm_whale_Peru_Livyatan.pdf)

## 개발

Node.js 환경에서 `npm install`과 `npm run build`를 차례로 실행하면 `src/ocean.js`에서 `docs/scene.js`를 빌드합니다. 정적 웹 서버에서 `docs` 폴더를 엽니다. 배포는 GitHub Pages를 사용합니다.

관람용으로 구성한 가상 환경입니다. 생물들은 지정된 경로로 움직이며 서로 겹쳐 보일 수 있습니다. 피부 무늬는 이 장면을 위해 생성한 이미지와 실시간 셰이더로 표현했습니다. [Three.js 라이선스](docs/THREE-LICENSE.txt)를 포함합니다.

