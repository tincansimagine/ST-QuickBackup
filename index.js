jQuery(() => {
    const host = document.querySelector('#extensions_settings');
    if (!host || document.querySelector('#st-quick-backup')) return;

    const panel = document.createElement('div');
    panel.id = 'st-quick-backup';
    panel.className = 'inline-drawer';
    panel.innerHTML = `
        <div class="inline-drawer-toggle inline-drawer-header">
            <b>실리 데이터 백업</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
        </div>
        <div class="inline-drawer-content">
            <p>현재 계정의 채팅, 캐릭터, 설정 등을 ZIP 하나로 저장합니다.</p>
            <small>API 키가 포함될 수 있어요. ZIP은 공개하지 마세요.</small>
            <button type="button" class="menu_button" style="width:100%;min-height:44px">
                <i class="fa-solid fa-download"></i> 내 데이터 ZIP 저장
            </button>
            <p role="status" aria-live="polite"></p>
        </div>`;
    host.append(panel);
    const button = panel.querySelector('button');
    const status = panel.querySelector('[role=status]');
    button.onclick = async () => {
        if (button.disabled) return;
        button.disabled = true;
        status.textContent = '백업 준비 중… 이 화면을 열어 두세요.';
        try {
            const name = 'SillyTavern-' + new Date().toISOString().replace(/[:.]/g, '-') + '.zip';
            // Open the picker before any network calls while user activation is valid.
            let file;
            if (window.showSaveFilePicker) {
                try {
                    file = await window.showSaveFilePicker({ suggestedName: name });
                } catch (error) {
                    if (error.name === 'AbortError') throw error;
                    // Embedded browsers may disallow the picker.
                }
            }
            const { getRequestHeaders } = SillyTavern.getContext();
            const me = await fetch('/api/users/me', { headers: getRequestHeaders(), cache: 'no-store' });
            if (!me.ok) throw new Error('계정을 확인할 수 없습니다. 다시 로그인해 주세요.');
            const { handle } = await me.json();
            if (!handle) throw new Error('현재 계정 정보가 없습니다.');
            status.textContent = handle + ' 폴더 압축 중…';
            const res = await fetch('/api/users/backup', {
                method: 'POST', headers: getRequestHeaders(), body: JSON.stringify({ handle }),
            });
            if (res.status === 403) throw new Error('백업 권한과 서버의 backups.allowFullDataBackup 설정을 확인하세요.');
            if (!res.ok || !res.headers.get('Content-Disposition')?.includes('.zip')) {
                throw new Error('ZIP을 받지 못했습니다. 서버 상태와 실리태번 버전을 확인하세요.');
            }
            if (file && res.body) {
                const writer = await file.createWritable();
                await res.body.pipeTo(writer);
                status.textContent = handle + ' ZIP 저장 완료';
            } else {
                const blob = await res.blob();
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = name;
                document.body.append(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(link.href), 120000);
                status.textContent = handle + ' ZIP 다운로드를 요청했습니다. 브라우저 다운로드 목록에서 완료 여부를 확인하세요.';
            }
        } catch (error) {
            status.textContent = error.name === 'AbortError' ? '저장을 취소했습니다.' : '백업 실패 · ' + error.message;
        } finally {
            button.disabled = false;
        }
    };
});
