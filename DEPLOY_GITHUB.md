# GitHub Pages 배포 방법

이 프로젝트는 저장소 이름을 자동으로 인식하므로 별도의 경로 수정 없이 GitHub Pages에 배포할 수 있습니다.

## 1. 공개 전 확인

- `src/App.jsx`의 전화번호, 이메일, 포트폴리오, GitHub 주소를 확인합니다.
- 증명사진과 이력 정보가 인터넷에 공개되어도 되는지 확인합니다.

## 2. GitHub 저장소에 업로드

1. GitHub에서 새 저장소를 만듭니다. 예: `adererror-resume`
2. 이 프로젝트의 파일과 폴더를 저장소 최상위에 그대로 업로드합니다.
3. 기본 브랜치가 `main`인지 확인합니다.

`.github/workflows/deploy.yml` 파일도 반드시 함께 업로드해야 합니다.

## 3. GitHub Pages 활성화

1. 저장소의 **Settings**를 엽니다.
2. 왼쪽 메뉴에서 **Pages**를 선택합니다.
3. **Build and deployment → Source**를 **GitHub Actions**로 설정합니다.

## 4. 배포 확인

`main` 브랜치에 파일이 올라가면 Actions가 자동으로 사이트를 빌드하고 배포합니다.

- 저장소가 `adererror-resume`이라면 주소는 보통 `https://사용자명.github.io/adererror-resume/`입니다.
- 저장소가 `사용자명.github.io`라면 주소는 `https://사용자명.github.io/`입니다.

GitHub의 **Actions** 탭에서 배포 진행 상태를 확인할 수 있습니다.
