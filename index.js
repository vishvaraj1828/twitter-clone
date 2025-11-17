/*
Challenge:
1. Put all of the data in its own file called
   data.js, and export it back into index.js. 
   Make any changes to index.html that are
   necessary to make this work.
2. console Log tweetsData.
*/

import {tweetsData}  from "./data.js"
console.log(tweetsData);

// Step 1

const tweetInput  = document.getElementById("tweet-input");
const tweetBtn =document.getElementById("tweet-btn");
const feed=document.getElementById("feed")

tweetBtn.addEventListener("click",function()
{
   console.log(tweetInput.value);
   tweetInput.value="";
})

// step2

// for(let tweet of tweetsData)
// {
//    console.log(tweet);
// }

// step3 create a function and add feedHtml link to feed and create a dynamic value

function getFeedHtml()
{
   let feedHtml="";
//    for (let tweet of tweetsData)
// step 4 than change for each
  tweetsData.forEach(function(tweet)
   {
       // Step12
     let likeIconClass="";
     let retweetIconClass=""
     
     if(tweet.isLiked )
     {
             likeIconClass ="liked"
     }
     else{
             likeIconClass="";
     }
     if(tweet.isRetweeted)
     {
             retweetIconClass ="retweeted"
     }

   //   step13

   let repliesHtml="";
   if(tweet.replies.length>0)
   {
      tweet.replies.forEach(function(reply)
      {
         repliesHtml+=`
        <div class="tweet-reply">
        <div class="tweet-inner">
        <img src="${reply.profilePic}" class="profile-pic">
        <div>
        <p class="handle">${reply.handle}</p>
        <p >${reply.tweetText}</p>
        </div>
        </div>
        </div>`;
      });
   }
 

// step4
     feedHtml +=`<div class="tweet">
    <div class="tweet-inner">
        <img src="${tweet.profilePic}" class="profile-pic">
        <div>
            <p class="handle">${tweet.handle}</p>
            <p class="tweet-text">${tweet.tweetText}</p>
            <div class="tweet-details">
                <span class="tweet-detail">  
                <i class="fa-regular fa-comment-dots" data-reply="${tweet.uuid}"></i>
                    ${tweet.replies.length}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-heart ${likeIconClass}" data-like="${tweet.uuid}"></i>
                    ${tweet.likes}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-retweet ${retweetIconClass}" data-retweet="${tweet.uuid}"></i>
                    ${tweet.retweets}
                </span>
            </div>   
        </div>            
    </div>
</div>

<div class="hidden" id="replies-${tweet.uuid}">
${repliesHtml}</div>`
   })
//step 4    feed.innerHTML =feedHtml;

  return feedHtml
}
// step 4 getFeedHtml()

// step5

function render()
{
   feed.innerHTML = getFeedHtml();

}
render()

tweetBtn.addEventListener("click", handleTweetBtnClick);

function handleTweetBtnClick() {
  const newTweet = {
    handle: `@DonaldTrump😎`,
    profilePic: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNG9nLDvwpZpGhpKerQHCd-J7xCH8i4Z_t9Q&s`,
    likes: 1200,
    retweets: 200,
    tweetText: tweetInput.value,
    replies: [],
    isLiked: false,
    isRetweeted: false,
    uuid: "21212231321313",
  };
  // console.log(newTweet);
  tweetsData.unshift(newTweet);
  render();
}

// step6
document.addEventListener("click",function(e)
{
 if(e.target.dataset.reply)
 {
   //  console.log(e.target.dataset.reply)

   // step14
   handleReplyClick(e.target.dataset.reply);
 }
 else if(e.target.dataset.like)
 {
    // step6 console.log(e.target.dataset.like)
    // step 7
    handleLikeClick(e.target.dataset.like)
 }
 else if(e.target.dataset.retweet)
 {
   //  console.log(e.target.dataset.retweet)
   // step11
   handleRetweetClick(e.target.dataset.retweet)
 }

})

// step14

function handleReplyClick(replyId)
{
   document.getElementById(`replies-${replyId}`).classList.toggle("hidden");
}

// step11

function handleRetweetClick(tweetId)
{
   const targetTweetObj =tweetsData.filter(function(tweet)
{
    return tweet.uuid === tweetId;
})[0];

if(targetTweetObj.isRetweeted)
{
   targetTweetObj. retweets--;
   targetTweetObj.isRetweeted=false;
}
else
{
   targetTweetObj.isRetweeted=true;
   targetTweetObj. retweets++;
   
}
render()
console.log(targetTweetObj);
}

// step7

function handleLikeClick(tweetId)
{
    // console.log(tweetId);
// step 8
const targetTweetObj =tweetsData.filter(function(tweet)
{
    return tweet.uuid === tweetId;
})[0];

// step8[0]
// step9
// targetTweetObj.likes++;
// render()
// step10

if(targetTweetObj.isLiked)
{
   targetTweetObj.likes--;
   targetTweetObj.isLiked=false;

}
else{
   targetTweetObj.isLiked=true;
   targetTweetObj.likes++;
}
render()

// step11

// / step8
//  const targetTweetObj = targetTweetArr[0];
 console.log(targetTweetObj);
}

