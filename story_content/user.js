function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6oRs7h6qUQ2":
        Script1();
        break;
      case "6P1WoItZXoX":
        Script2();
        break;
      case "6cmcLKXc30R":
        Script3();
        break;
      case "5sfPht2CtIl":
        Script4();
        break;
      case "5rvy1BLlW8O":
        Script5();
        break;
      case "6kXBaWoMk61":
        Script6();
        break;
      case "6BOZVBy8mll":
        Script7();
        break;
      case "6VR9SUhmNN7":
        Script8();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSong 1');
audio.src="musik.mp3";
audio.load();
audio.play();
audio.volume=1.0;

}

function Script2()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 0.0;
}

function Script3()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 1.0;
}

function Script4()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 2.0;
}

function Script5()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 3.0;
}

function Script6()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 4.0;
}

function Script7()
{
  var audio = document.getElementById('bgSong 1');
audio.volume= 5.0;
}

function Script8()
{
  var player = GetPlayer();

var j1 = player.GetVar("labirin");
var j2 = player.GetVar("brankas");
var j3 = player.GetVar("kapalselam");
var tanggal = new Date().toLocaleDateString("id-ID");

var isiFile = "Tanggal: " + tanggal + "\n\n";
isiFile += "Studi Kasus 1-Kode Pintu Labirin"+"\n";
isiFile += "Jawab:"+j1+ "\n";
isiFile += "Studi Kasus 2-Kode Brankas"+"\n";
isiFile += "Jawab:"+j2 + "\n";
isiFile += "Studi Kasus 3-Panel Kapal Selam"+"\n";
isiFile += "Jawab:"+j3 + "\n";

var textFile = new Blob([isiFile], { type: 'text/plain' });

var downloadLink = document.createElement("a");

downloadLink.href = URL.createObjectURL(textFile);
downloadLink.download = "Jawaban_Studi_Kasus"+ ".txt";
document.body.appendChild(downloadLink);
downloadLink.click();
document.body.removeChild(downloadLink);
}

