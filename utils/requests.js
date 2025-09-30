// const API_KEY = process.env.API_KEY;
// const API_KEY = 02c20c96c691a2573330b31b5d6456d8
export default {

  fetchTrending: {
    title: "Trending",
    url: `/trending/all/week?api_key=02c20c96c691a2573330b31b5d6456d8&language=en-US`,
  },
  fetchTopRated: {
    title: "Top Rated",
    url: `/movie/top_rated?api_key=02c20c96c691a2573330b31b5d6456d8&language=en-US`,
  },
  fetchActionMovies: {
    title: "Action",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=28`,
  },
  fetchComedyMovies: {
    title: "Comedy",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=35`,
  },
  fetchHorrorMovies: {
    title: "Horror",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=27`,
  },
  fetchRomanceMovies: {
    title: "Romance",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8v&with_genres=10749`,
  },
  fetchMystery: {
    title: "Mystery",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8}&with_genres=9648`,
  },
  fetchScifi: {
    title: "Sci-FI",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=878`,
  },
  fetchWestern: {
    title: "Western",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=37`,
  },
  fetchAnimation: {
    title: "Animation",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=16`,
  },
  fetchTV: {
    title: "TV Movie",
    url: `/discover/movie?api_key=02c20c96c691a2573330b31b5d6456d8&with_genres=10770`,
  },

  // fetchTrending: {
  //   title: "Trending",
  //   url: `/trending/all/week?api_key=02c20c96c691a2573330b31b5d6456d8&language=en-US`,
  // },
  // fetchTopRated: {
  //   title: "Top Rated",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  // },
  // fetchActionMovies: {
  //   title: "Action",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  // },
  // fetchComedyMovies: {
  //   title: "Comedy",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  // },
  // fetchHorrorMovies: {
  //   title: "Horror",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  // },
  // fetchRomanceMovies: {
  //   title: "Romance",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  // },
  // fetchMystery: {
  //   title: "Mystery",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=9648`,
  // },
  // fetchScifi: {
  //   title: "Sci-FI",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=878`,
  // },
  // fetchWestern: {
  //   title: "Western",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=37`,
  // },
  // fetchAnimation: {
  //   title: "Animation",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=37`,
  // },
  // fetchTV: {
  //   title: "TV Movie",
  //   url: `/discover/movie?api_key=${API_KEY}&with_genres=37`,
  // },
};



