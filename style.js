function displayText() {
    var inputText = document.getElementById('input').value;
    var outputText = document.getElementById('output');

    //ここに空欄チェックを書く
    if (inputText === "") {
      alert("入力値が空です。");
      outputText.classList.remove('highlight');
      return false; 
    }

    //文字を表示する処理
    outputText.textContent = inputText;

    //ハイライトを切り替える処理
    outputText.classList.toggle('highlight');
    
    return true; 
}

//表示ボタンのクリックイベント
document.getElementById('displayButton').addEventListener('click', displayText);

    //背景色を変更する関数
    var colors = ['lightblue', 'lightgreen', 'lightcoral'];
    var colorIndex = 0;

    function changeStyle() {
        document.body.style.backgroundColor = colors[colorIndex];

        colorIndex++;

        if (colorIndex >= colors.length) {
            colorIndex = 0;
        }
    }
   
    //背景色変更ボタンのクリックイベント
    document.getElementById('changeButton').addEventListener('click', changeStyle);

function addRow() {
    var deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';

    //入力された文字を取得
    var inputText = document.getElementById('input').value;

    //テーブルを取得
    var inputTable = document.getElementById('dataTable');

    //新しい行を作成
    var newRow = document.createElement('tr');

    //内容を入れるセルを作成 
    var textCell = document.createElement('td');
    textCell.textContent = inputText;

    //操作ボタンを入れるセルを作成
    var buttonCell = document.createElement('td');

    //削除ボタンを押したときの処理
    deleteButton.addEventListener('click', function() {
        newRow.remove();
        updateRowCount();
    });

    //セルに削除ボタンを追加
    buttonCell.appendChild(deleteButton);

    //行に2つのセルを追加
    newRow.appendChild(textCell);
    newRow.appendChild(buttonCell);

    //行が3行以上の場合1行目を削除
    if (inputTable.rows.length >= 3) {
        inputTable.rows[0].remove();
    }

    //テーブルに行を追加
    inputTable.appendChild(newRow);

    //行を更新
    updateRowCount();
}

function updateRowCount() {
    var dataTable = document.getElementById('dataTable');
    var rowCount = document.getElementById('rowCount');
    var displayButton = document.getElementById('displayButton');

    //現在の行数を取得
    var count = dataTable.rows.length

    //行数を表示
    rowCount.textContent = count;

    //3件以上なら表示ボタンを非表示
    if (count >= 3) {
        displayButton.style.display = 'none';
    } else {
        displayButton.style.display = "";
    }
}

document.getElementById('addButton').addEventListener('click', addRow);

//1から5までループ表示
for (var i = 1; i <= 5; i++) {
    console.log(i);
}