var video = document.querySelector('#player1');

window.addEventListener("load", function()  {
	console.log("Good job opening the window");
	video.autoplay = false;
	video.loop = false;
	console.log("Auto play is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);
});

document.querySelector('#play').addEventListener("click", function () {
	console.log("Play Video");
	video.play();
	document.querySelector('#volume').innerHTML = video.volume*100 +"%";
});

document.querySelector('#pause').addEventListener("click",function () {
	console.log("Pause Video");
	video.pause();
})

document.querySelector('#slower').addEventListener("click",function () {
	console.log("Current speed is " + video.playbackRate);
	video.playbackRate = video.playbackRate * (0.9);
	console.log("New speed is " + video.playbackRate);
})

document.querySelector('#faster').addEventListener("click",function () {
	console.log("Current speed is " + video.playbackRate);
	video.playbackRate = video.playbackRate * (1/0.9);
	console.log("New speed is " + video.playbackRate);
})

document.querySelector('#skip').addEventListener("click", function () {
	console.log("The duration is " + video.duration);
	console.log("The current location is " + video.currentTime);
	video.currentTime = video.currentTime + 10;
	video.loop = true;
	console.log("The new location is " + video.currentTime);
})

document.querySelector('#mute').addEventListener("click", function () {
	if(video.muted == false) {
		video.muted = true;
		console.log("Muting the video");
		document.querySelector("#mute").innerHTML = "Unmute";
	}
	else if(video.muted == true) {
		video.muted = false;
		console.log("Unmuting the video");
		document.querySelector("#mute").innerHTML = "Mute";
	}
})

document.querySelector('#slider').addEventListener("input", function () {
	console.log("Changing the volume using the slider");
	console.log(this.value)
	video.volume = (this.value)*0.01;
	document.querySelector('#volume').innerHTML = this.value + "%";
})

document.querySelector('#vintage').addEventListener("click", function () {
	console.log("old Vintage mode");
	video.classList.add('oldSchool');  
})

document.querySelector('#orig').addEventListener("click", function () {
	console.log("Original mode")
	video.classList.remove('oldSchool');  
})

