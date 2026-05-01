const booksData = [
  {
    id: 1,
    title: "When A Woman Is In Love",
    author: "Ishika Rajore",
    price: 199,
    cover: "https://m.media-amazon.com/images/I/31Y6QHMJlPL._SY445_SX342_FMwebp_.jpg",
    category: "romance"
  },
  
  {
    id: 2,
    title: "A Good Girl's Guide to Murder",
    author: "Holly Jackson",
    price: 329,
    cover: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRBeskZ9ooehSR4FaRRTb8MXB3a06dF7m8EzMrg_6Xe7a5OXbS82YF9w2fzIN-mePMSs2IBcuFr38UTxzc-__daBjhgJT8GBA",
    category: "mystery"
  },
  {
    id: 3,
    title: "If me NOT then who",
    author: "Abhipsha pattanaik",
    price: 249,
    cover: "https://m.media-amazon.com/images/I/61TgpiQJl4L._AC_UF1000,1000_QL80_.jpg",
    category: "romance"
  },
  {
    id: 4,
    title: "BUNGLE Verity",
    author: "Colleen Hoover",
    price: 279,
    cover: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRzgihrxGUImr4SYQtV0ojgbusElbRKYw38QJpittP9H9uTjbvVQrMjW4XKgY53HCRQWB-saPahLQNz3-nN9HjlhFq4IdiyuoBh4yjiOcsBz67YOMRMGVniJmA",
    category: "mystery"
  },
  
  {
    id: 5,
    title: "The Girl in the House",
    author: "Harshvardhan Rao",
    price: 289,
    cover: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS95m1AvvJ_w895QN4sSf15n2CJTprLvY-Pj10mBEb_Zq67U4up1yTsgVNunCt0lYRS3NbOVTvueAXRJqEl6htTe9ynShV5F_t1SWA2O8K5",
    category: "mystery"
  },
  {
    id: 6,
    title: "History Of The World",
    author: "Arjun Dev",
    price: 310,
    cover: "https://rukminim2.flixcart.com/image/1500/1500/xif0q/regionalbooks/0/u/6/history-of-the-world-eng-edn-paperback-1-january-2019-original-imags9shzhq5qxzh.jpeg",
    category: "history"
  },
  {
    id: 7,
    title: "India : A History",
    author: "John Keay",
    price: 349,
    cover: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSHcw7bM3stahnE35MxEq6cZsVfLggdsIdQBeRxblN8In3gLmKMexG6EPy2wwPqtzRmYk1LwWhqiKWi5DtRNXl0AvyOtXEeAGbD-zS9MtJO6j8jxeEo_mXu",
    category: "history"
  },
  {
    id: 8,
    title: "The Little Prince",
    author: "Saint- Exupery, Antoine de",
    price: 269,
    cover: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRMAqF0IOuHMcuxK9sGyexxXPBL7eTL2y9h0jRJP8-liq2HF6V6rL55wxrmlevrajPzOAP3Ca8V3jQxeUG_caFo6WOhAs7IMeypgbSbJoCd6PzBx-KYhgnh",
    category: "fiction"
  },
  {
    id: 9,
    title: "The Queen of Nothing ",
    author: "Holly Black",
    price: 299,
    cover: "https://m.media-amazon.com/images/I/515w8A9FG4L._SY445_SX342_FMwebp_.jpg",
    category: "mystery"
  },
  {
    id: 10,
    title: "Heart of Mischief",
    author: "Emma Noyes",
    price: 259,
    cover: "https://m.media-amazon.com/images/I/51LilfgDpaL._SY445_SX342_FMwebp_.jpg",
    category: "mystery"
  },
  {
    id: 11,
    title: "Written in Her Name",
    author: "Divyansh Shrimali",
    price: 319,
    cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjyt2c7tSxRaW1Pj3CMdzpAOFhi-1_CwJ0yVHCuvMsUEFID9xyLNNYwbCpgE7ZAOfAp___ccmxIX0sPErgm5WKo-wz97fWZAALBYR1uVYBXWapfzghMUgnA-EFjNxNiDR2wWKwO2rDAO6lVOXo3pv6_GJffDNYBPHvHowK0HJFnrCGceyuBTdmJzgKMC_oP/s16000/Image_0.jpg",
    category: "romance"
  },
  {
    id: 12,
    title: "IKIGKI",
    author: "Francesc García",
    price: 279,
    cover: "https://m.media-amazon.com/images/I/81l3rZK4lnL._SY425_.jpg",
    category: "fiction"
  },
  {
    id: 13,
    title: "Believe in Yourself",
    author: "Dr. Joseph Murphy",
    price: 289,
    cover: "https://m.media-amazon.com/images/I/41RVqoveEpL._SY445_SX342_FMwebp_.jpg",
    category: "self-help"
  },
  {
    id: 14,
    title: "The World Inside Me",
    author: "Sonal Soni",
    price: 299,
    cover: "https://m.media-amazon.com/images/I/41LC0ChJ1lL._SY445_SX342_FMwebp_.jpg",
    category: "fiction"
  },
  {
    id: 15,
    title: "The Universe Always has a Plan",
    author: "Matt Kahn",
    price: 339,
    cover: "https://m.media-amazon.com/images/I/41wAhdpBMUL._SY445_SX342_FMwebp_.jpg",
    category: "self-help"
  },
  {
    id: 16,
    title: "Destiny of Souls",
    author: "Michael Newton",
    price: 249,
    cover: "https://m.media-amazon.com/images/I/51lUUs+k7FL._SY445_SX342_FMwebp_.jpg",
    category: "self-help"
  },
  {
    id: 17,
    title: "Something I Never Told You",
    author: "Shravya Bhinder",
    price: 279,
    cover: "https://m.media-amazon.com/images/I/91PQFpYWLwL._SY466_.jpg",
    category: "romance"
  },
  {
    id: 18,
    title: "Was I Ever Enough",
    author: "Yash Ranjit Jain",
    price: 299,
    cover: "https://m.media-amazon.com/images/I/712bIHFJvmL._SY522_.jpg",
    category: "romance"
  },
  {
    id: 19,
    title: "Better Than Best Friends",
    author: "Ahona Sadhu",
    price: 319,
    cover: "https://m.media-amazon.com/images/I/718QOMOhIQL._SY522_.jpg",
    category: "self-help"
  },
  {
    id: 20,
    title: "Maybe in Another Life",
    author: "Taylor Jenkins Reid",
    price: 289,
    cover: "https://m.media-amazon.com/images/I/91GCb0MDLAL._SY466_.jpg",
    category: "fiction"
  },
  {
    id: 21,
    title: "IF WE EVER MEET AGAIN",
    author: "Ana Huang",
    price: 509,
    cover: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR2ryUcHQ3mrD6EqQ75rkTtGOBmIKaraomAZ35Q2e5fAFlG-wLSOHbbfMPf8VK6aS3UdDF3vd0VFIyGGH71jgLCQ8Zvl8-8bg",
    category: "fiction"
  },
  {
    id: 22,
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    price: 299,
    cover: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQoGIZ7EujtOIyc1Vz8R8u2kuD5dszYbfi1xd0Wm880SM39nzw9WVQL22ML7nAQIcW-MC0Cr_TPvrX7migKOBvCLSDYRRJFQyx9LAJnf0SKC4RLDjfX5jft",
    category: "self-help"
  },
  
];


export default booksData;



