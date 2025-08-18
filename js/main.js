var btn = document.getElementById("btn");
var headTwo = document.getElementById("headTwo");
var headThree = document.getElementById("headThree");
var img = document.getElementById("img");
lastNumOfQuotes = null;


var Quotes =
[
{
    quote : "“Be yourself; everyone else is already taken.”" ,
    author : "― Oscar Wilde",
    src : "images/― Oscar Wilde_.jpg"
},
{
    quote : "“So many books, so little time.”",
    author : "― Frank Zappa",
    src : "images/Frank Zappa.jpg"
},
{
    quote : "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author : "― Albert Einstein",
    src : "images/Albert Einstein.jpg"
},
{
    quote : "“A room without books is like a body without a soul.”",
    author : "― Marcus Tullius Cicero",
    src : "images/Marcus Tullius Cicero.jpg"
},
{
    quote : "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
    author : "― Bernard M. Baruch",
    src : "images/Bernard M. Baruch.jpg"
},
{
    quote : "“You've gotta dance like there's nobody watching, Love like you'll never be hurt, Sing like there's nobody listening, And live like it's heaven on earth.”",
    author : "― William W. Purkey",
    src : "images/William W. Purkey.jpg"
},
{
    quote : "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
    author : "― Dr. Seuss",
    src : "images/Dr. Seuss.jpg"
},
{
    quote : "“Be the change that you wish to see in the world.”",
    author : "― Mahatma Gandhi",
    src : "images/Mahatma Gandhi.jpg"
},
{
    quote : "“In three words I can sum up everything I've learned about life: it goes on.”",
    author : "― Robert Frost",
    src : "images/Robert Frost.jpg"
},
{
    quote : "“Don’t walk in front of me… I may not follow Don’t walk behind me… I may not lead Walk beside me… just be my friend”",
    author : "― Albert Camus",
    src : "images/Albert Camus.jpg"
},
{
    quote : "“If you tell the truth, you don't have to remember anything.”",
    author : "― Mark Twain",
    src : "images/Mark Twain.jpg"
},
{
    quote : "“Friendship ... is born at the moment when one man says to another 'What! You too? I thought that no one but myself . . .”",
    author : "― C.S. Lewis, The Four Loves",
    src : "images/C.S. Lewis, The Four Loves.jpg"
},
{
    quote : "“To live is the rarest thing in the world. Most people exist, that is all.”",
    author : "― Oscar Wilde",
    src : "images/― Oscar Wilde_.jpg"
},
{
    quote : "“A friend is someone who knows all about you and still loves you.”",
    author : "― Elbert Hubbard",
    src : "images/― Elbert Hubbard.jpg"
}
];


function getQuotes(arr){
    do
    {
         var numQuote = Math.floor(Math.random() * arr.length) ;

    }while(numQuote === lastNumOfQuotes)

    lastNumOfQuotes = numQuote;
        
    headTwo.innerHTML = arr[numQuote].quote;
    headThree.innerHTML = arr[numQuote].author;
    img.style.display = "block";
    headTwo.classList.remove("scale")
    img.classList.remove("shadow"); //Remove the class to reset the animation
    void headTwo.offsetWidth;  // Force a reflow to ensure the browser registers the style change
    headTwo.classList.add("scale"); //Add the class to restart the animation
    img.classList.add("shadow");
    img.setAttribute("src" , arr[numQuote].src);// to put img-source in src
}

btn.addEventListener("click" , function(){
    getQuotes(Quotes);
})
  