document.getElementById('submit-btn').addEventListener('click', function() {
    const account = document.getElementById('account').value;
    const pass = document.getElementById('password').value;

    if (account && pass) {
        // 1. 將輸入的內容填入彈窗對應位置
        document.getElementById('display-acc').innerText = account;
        document.getElementById('display-pass').innerText = pass;

        // 2. 顯示彈窗
        document.getElementById('modal-overlay').style.display = 'flex';
    } else {
        alert("請輸入正確的 Apple ID 與密碼");
    }
});

// 點擊彈窗內的「確定」按鈕關閉彈窗
document.getElementById('close-btn').addEventListener('click', function() {
    document.getElementById('modal-overlay').style.display = 'none';
    
    // 選取是否清空欄位（作業演示建議清空）
    document.getElementById('account').value = "";
    document.getElementById('password').value = "";
});