console.log("index.js loaded");
function removeActiveClass() {
  const activeButtons = document.getElementsByClassName("active");
   console.log(activeButtons);


 for(let btn of activeButtons){
  btn.classList.remove("active");
 }

  }


function loadCategories() {

    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
}

function displayCategories(categories) {
    const categoryContainer = document.getElementById("category-container");
        for (let cat of categories) {
            console.log(cat);

            const categoryDiv = document.createElement("div");
            categoryDiv.innerHTML = `
            <button id="btn-${cat.category_id}" onclick="loadCategoriesVideos(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>
            `;

               categoryContainer.append(categoryDiv);
}


}



function loadVideos() {
    fetch(" https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      document.getElementById("btn-all").classList.add("active");
      displayVideos(data.videos)
    });
}






const loadCategoriesVideos=(id) => {
    const url = ` https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    console.log(url);


    fetch(url)
    .then((res) => res.json())
    .then((data) => {
            removeActiveClass();
      const clickedButton = document.getElementById(`btn-${id}`);
      clickedButton.classList.add("active");
      // console.log(clickedButton);
      displayVideos(data.category)
    });  


}







const displayVideos = (videos) => {
     const videoContainer = document.getElementById("video-container");

    
      videoContainer.innerHTML = ""; 



if (videos.length == 0) {

    videoContainer.innerHTML = `

<div class="col-span-full flex flex-col  justify-center items-center text-center py-20">
    <img src="Icon.png" alt="" srcset="">
    <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
  </div>
    `;

    return;


}

     videos.forEach((video) => {
     console.log(video);

     const videoCard = document.createElement("div");

     videoCard.innerHTML = `
     
     <div class="card bg-base-100 ">
  <figure class="relative ">
    <img class="w-full h-[250px] object-cover"
      src="${video.thumbnail}"
      alt="" />
      <span class="absolute bottom-2 right-2 text-sm text-white bg-black px-2 rounded">3hr 56 min ago</span>
  </figure>

  <div class=" flex gap-3 px-0 py-5 ">
    <div class="profile">
      <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring-2 ring-offset-2">
    <img src="${video.authors[0].profile_picture}" />
  </div>

</div>
    </div>
    <div class="intro">
      <h2 class="text-sm font-semibold" >${video.title}</h2>
</h2>

<p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name} <img class="h-5 w-5" src="https://img.icons8.com/?size=32&id=2AuMnRFVB9b1&format=png" alt="" srcset=""> </p>
    
<p class="text-sm text-gray-400">${video.others.views} views</p>
</div>
    </div>
  </div>
     
     `;
     videoContainer.appendChild(videoCard);
     });

};


loadCategories();
// loadVideos();

