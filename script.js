// // // alert("WE ARE IN JAVASCRIPT");
// // // console.log("Let's write javasript");
// // // let currentSong;
// // // async function getSongs()
// // // {
// // //     let a= await fetch("http://127.0.0.1:5500/songs");
// // //     let response=await a.text();
// // //     console.log(response);
// // //     let div= document.createElement("div");
// // //     div.innerHTML=response;
// // //     let as = div.getElementsByTagName("a")
// // //     let songs= []
// // //     for (let index = 0 ; index<as.length ; index++)
// // //     {
// // //         const element = as[index];
// // //         if(element.href.endsWith("mp3"))
// // //         {
// // //             songs.push(element.href.split("/songs/")[1])
// // //         }
// // //     }
// // //     return songs;
// // // }

// // // const playMusic=(track)=>{
// // //     currentSong.src = "/songs/" + track
// // //     currentSong.play(track)
// // // }
// // // async function main(){

// // //     // get lists of songs
// // // let songs = await getSongs();
// // // console.log(songs);

// // // let songUl=document.querySelector(".songsList").getElementsByTagName("ul")[0]

// // // for (const song of songs) {
// // //     songUl.innerHTML=songUl.innerHTML+ `<li> 
// // //     <img src="music.svg" alt="Music logo" class="music-icon" />

// // //          <div class="info">
// // //            <div class="song-name">${song} </div>
// // //           <div class="song-artist">Mehrab</div>
// // //         </div>

// // //   <div class="playnow">
// // //     <span>Play Now</span>
// // //     <img src="play-button.png" width="30" height="30" alt="Play Button"/>
// // //   </div></li>`;

// // // }
// // // Array.from(document.querySelector(".songsList").getElementsByTagName("li")).forEach(e=>{
// // //     e.addEventListener("click",element=>{
// // //         console.log(e.querySelector(".info").firstElementChild.innerHTML)
// // //         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
// // //     })
// // // })

// // // // pla the 1st song
// // // var audio = new Audio(songs[0]);
// // // //audio.play();
// // // audio.addEventListener("loadeddata",()=>{
// // //     console.log(audio.duration,audio.currentSrc,audio.currentTime)
// // // });
// // // }
// // // main();



// console.log("Let's write JavaScript");
// let currentSong;
// let songs;
// function format(t) {
//   let m = Math.floor(t / 60);
//   let s = Math.floor(t % 60);
//   return `${m}:${s < 10 ? "0" + s : s}`;
// }




// async function getSongs() {
//   let res = await fetch("songs.json");
//   let songs = await res.json();
//   return songs;
// }

// const playMusic = (track) => {
//   if (!currentSong) currentSong = new Audio();
//   currentSong.src = "songs/" + track;
//   currentSong.play();
//   play.src = "pause.png"
//   document.querySelector(".songinfo").innerHTML = track
//   // document.querySelector(".songtime").innerHTML = "00:00 / 00:00"
//   currentSong.onloadedmetadata = () => {
//     document.querySelector(".songtime").innerHTML = `0:00 / ${format(currentSong.duration)}`;
//   };

//   currentSong.ontimeupdate = () => {
//     document.querySelector(".songtime").innerHTML = `${format(currentSong.currentTime)} / ${format(currentSong.duration)}`;
//   };
//   const seekbar = document.querySelector(".seekbar");
//   const circle = document.querySelector(".circle");

//   setInterval(() => {
//     if (currentSong && !currentSong.paused) {
//       const progress = (currentSong.currentTime / currentSong.duration) * 100;
//       circle.style.left = `${progress}%`;
//     }
//   }, 500); // update every 0.5s

// };

// async function main() {
//    songs = await getSongs();
//   console.log("Songs list:", songs);

//   let songUl = document.querySelector(".songsList ul");

//   for (const song of songs) {
//     songUl.innerHTML += `
//       <li>
//         <img src="music.svg" alt="Music logo" class="music-icon" />
//         <div class="info">
//           <div class="song-name">${song}</div>
//           <div class="song-artist">Mehrab</div>
//         </div>
//         <div class="playnow">
//           <span>Play Now</span>
//           <img src="play-button.png" width="30" height="30" alt="Play Button"/>
//         </div>
//       </li>`;
//   }

//   Array.from(document.querySelectorAll(".songsList li")).forEach((e) => {
//     e.addEventListener("click", () => {
//       const songName = e.querySelector(".song-name").innerText.trim();
//       playMusic(songName);
//     });
//   });

//   // Optionally auto-play the first song
//   // currentSong = new Audio("songs/" + songs[0]);
//   // currentSong.play();
//   play.addEventListener("click", () => {
//     if (currentSong.paused) {
//       currentSong.play()
//       play.src = "play-btn.svg"
//     }
//     else {
//       currentSong.pause()
//       play.src = "pause.png"
//     }
//   })
//   // Add event-listener to seekbar
//   document.querySelector(".seekbar").addEventListener("click", (e) => {
//     let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
//     document.querySelector(".circle").style.left = percent + "%";
//     if (currentSong && currentSong.duration) {
//       currentSong.currentTime = (currentSong.duration * percent) / 100;
//     }
//   });
//  // Add event-listener to hamburger
//  document.querySelector(".hamburger").addEventListener("click",()=>{
//   document.querySelector(".left-side").style.left = "0" 
//  })
//  // Add event-listener to close icon
 
// document.querySelector(".close").addEventListener("click",()=>{
//   document.querySelector(".left-side").style.left = "-100%" 

// })
                                     
// document.querySelector(".previous").addEventListener("click", () => {
//   if (!currentSong || songs.length === 0) return;

//   let songName = currentSong.src.split("/").pop();
//   let index = songs.indexOf(songName);

//   if ((index - 1) >= 0) {
//     playMusic(songs[index - 1]); // ✅ Corrected
//   }
// });

// document.querySelector(".next").addEventListener("click", () => {
//   if (!currentSong || songs.length === 0) return;

//   let songName = currentSong.src.split("/").pop();
//   let index = songs.indexOf(songName);

//   if ((index + 1) < songs.length) {
//     playMusic(songs[index + 1]); // ✅ Corrected
//   }
// });
// // event listener for volume btn

// document.getElementById("volumebutton").addEventListener("input", (e) => {
//   console.log("Setting volume:", e.target.value);
//   if (currentSong) {
//     currentSong.volume = parseInt(e.target.value) / 100;
//   }
// });


// }
// main();

               
// This version will support clicking on any album card to load specific songs
// Then clicking on a sidebar song to play it

let currentSong;
let allSongsData = {};
let currentAlbumSongs = [];

function format(t) {
  let m = Math.floor(t / 60);
  let s = Math.floor(t % 60);
  return `${m}:${s < 10 ? "0" + s : s}`;
}

async function getSongs() {
  const res = await fetch("songs.json");
  return await res.json();
}

const playMusic = (track) => {
  if (!currentSong) currentSong = new Audio();
  currentSong.src = "songs/" + track;
  currentSong.play();
  document.getElementById("play").src = "pause.png";
  document.querySelector(".songinfo").innerHTML = track;

  currentSong.onloadedmetadata = () => {
    document.querySelector(".songtime").innerHTML = `0:00 / ${format(currentSong.duration)}`;
  };

  currentSong.ontimeupdate = () => {
    document.querySelector(".songtime").innerHTML = `${format(currentSong.currentTime)} / ${format(currentSong.duration)}`;
  };

  const seekbar = document.querySelector(".seekbar");
  const circle = document.querySelector(".circle");
  setInterval(() => {
    if (currentSong && !currentSong.paused) {
      const progress = (currentSong.currentTime / currentSong.duration) * 100;
      circle.style.left = `${progress}%`;
    }
  }, 500);
};

function renderSongsToSidebar(songList) {
  let songUl = document.querySelector(".songsList ul");
  songUl.innerHTML = "";

  songList.forEach(song => {
    songUl.innerHTML += `
      <li>
        <img src="music.svg" alt="Music logo" class="music-icon" />
        <div class="info">
          <div class="song-name">${song}</div>
          <div class="song-artist">Mehrab</div>
        </div>
        <div class="playnow">
          <span>Play Now</span>
          <img src="play-button.png" width="30" height="30" alt="Play Button"/>
        </div>
      </li>`;
  });

  Array.from(document.querySelectorAll(".songsList li")).forEach((e) => {
    e.addEventListener("click", () => {
      const songName = e.querySelector(".song-name").innerText.trim();
      playMusic(songName);
    });
  });
}

async function main() {
  allSongsData = await getSongs();

  // Setup album cards
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      const album = card.getAttribute("data-album");
      if (allSongsData[album]) {
        currentAlbumSongs = allSongsData[album];
        renderSongsToSidebar(currentAlbumSongs);
      }
    });
  });

  // play/pause toggle
  document.getElementById("play").addEventListener("click", () => {
    if (!currentSong) return;
    if (currentSong.paused) {
      currentSong.play();
      document.getElementById("play").src = "pause.png";
    } else {
      currentSong.pause();
      document.getElementById("play").src = "play-btn.svg";
    }
  });

  // seekbar click
  document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    if (currentSong && currentSong.duration) {
      currentSong.currentTime = (currentSong.duration * percent) / 100;
    }
  });

  // hamburger / close
  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left-side").style.left = "0";
  });

  document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left-side").style.left = "-100%";
  });

  // prev/next
  document.querySelector(".previous").addEventListener("click", () => {
    if (!currentSong || currentAlbumSongs.length === 0) return;
    let songName = currentSong.src.split("/").pop();
    let index = currentAlbumSongs.indexOf(songName);
    if (index > 0) playMusic(currentAlbumSongs[index - 1]);
  });

  document.querySelector(".next").addEventListener("click", () => {
    if (!currentSong || currentAlbumSongs.length === 0) return;
    let songName = currentSong.src.split("/").pop();
    let index = currentAlbumSongs.indexOf(songName);
    if (index < currentAlbumSongs.length - 1) playMusic(currentAlbumSongs[index + 1]);
  });

  // volume slider
  document.getElementById("volumebutton").addEventListener("input", (e) => {
    if (currentSong) {
      currentSong.volume = parseInt(e.target.value) / 100;
    }
  });
}

main();
