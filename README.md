# 실리 데이터 백업 · ST-QuickBackup

SillyTavern 확장 메뉴에서 현재 계정의 사용자 폴더를 ZIP으로 저장합니다. 기본 계정은 보통 `data/default-user/`입니다. 별도 서버 플러그인 없이 [공식 백업 API](https://github.com/SillyTavern/SillyTavern/blob/release/src/endpoints/users-private.js)를 사용합니다.

## 설치

- GitHub에 올릴 때는 `tincansimagine/ST-QuickBackup` 저장소 최상위에 manifest.json, index.js, README.md를 두세요.
- 게시 후 실리태번 → 확장 → 확장 설치에 `https://github.com/tincansimagine/ST-QuickBackup`을 입력하고 새로고침하세요.
- 수동 설치는 확장 ZIP을 풀어 `data/default-user/extensions/ST-QuickBackup/manifest.json`과 같은 위치에 파일들을 둔 뒤 새로고침하세요. 다른 계정이라면 해당 계정 폴더를 사용하세요.

## 새 폰으로 옮기기

1. 기존 폰에서 생성과 편집을 마치고 설정 저장을 기다립니다. 확장 → 실리 데이터 백업 → **내 데이터 ZIP 저장**을 누릅니다. 다운로드가 끝날 때까지 화면을 유지하세요.
2. ZIP을 열어 settings.json, characters, chats 등 필요한 항목이 있는지 확인하고 새 폰으로 안전하게 복사합니다. **대화와 API 키가 들어갈 수 있으니 백업 ZIP을 GitHub에 올리지 마세요.**
3. 새 폰에서 같은 버전의 실리태번을 한 번 실행한 뒤 서버를 완전히 종료합니다. 새 폰의 기존 사용자 폴더는 따로 보관하세요.
4. 빈 `data/default-user/` 폴더에 ZIP 내용물을 풉니다. 최종 경로가 `data/default-user/settings.json`인지 확인하세요. 압축 앱이 만든 중간 폴더가 끼면 그 안의 내용물만 옮기세요.
5. 서버를 다시 켜고 채팅, 캐릭터, 연결 설정을 확인한 뒤 기존 폰을 정리하세요. 서버 설정에 따라 secrets.json이 제외되면 API 키를 다시 입력하세요.

## 범위와 제한

- 서버가 다른 기기에서 실행된다면 그 서버의 현재 계정이 백업됩니다. 같은 서버에 계속 접속할 경우 새 폰에서도 같은 계정으로 접속하면 됩니다.
- config.yaml, 계정 DB, 전역 확장, 서버 플러그인과 브라우저 저장소 등 사용자 폴더 밖의 데이터는 별도입니다. ZIP 복원에는 서버 파일 접근 권한이 필요합니다.
- 저장 위치 선택을 지원하는 브라우저에서는 파일로 직접 스트리밍합니다. 그 외에는 ZIP 전체를 브라우저에서 받은 뒤 저장하므로 대용량은 실패할 수 있습니다. 이 경우 서버를 중지하고 사용자 폴더를 직접 복사하세요.
- 403 오류가 뜨면 서버 관리자에게 권한과 `backups.allowFullDataBackup` 설정을 확인하세요.
