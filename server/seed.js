// seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from './src/models/Movie.js';

dotenv.config();

const movies = [
  {
    title: "Mufasa: The Lion King (2024)",
    genre: "Animation",
    classification: "G",
    duration: 88,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/lurEK87kukWNaHd0zYnsi3yzJrs.jpg"
    
  },
  {
    title: "Frozen (2013)",
    genre: "Animation",
    classification: "PG",
    duration: 102,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/mmWheq3cFI4tYrZDiATOkCNTqgK.jpg"
  },
  {
    title: "Aladdin (1994)",
    genre: "Adventure",
    classification: "PG",
    duration: 128,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/dRNU7gkF8SnYRDjU61TbWpzcSrR.jpg"
  },
  {
    title: "Toy Story (1995)",
    genre: "Animation",
    classification: "G",
    duration: 81,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"
  },
  {
    title: "Finding Nemo",
    genre: "Animation",
    classification: "G",
    duration: 100,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
  },
  {
    title: "Moana (2016)",
    genre: "Adventure",
    classification: "PG",
    duration: 107,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/9tzN8sPbyod2dsa0lwuvrwBDWra.jpg"
  },
  {
    title: "Coco(2017)",
    genre: "Animation",
    classification: "PG",
    duration: 105,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"
  },
  {
    title: "Raya and the Last Dragon (2021)",
    genre: "Fantasy",
    classification: "PG",
    duration: 107,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/5nVhgCzxKbK47OLIKxCR1syulOn.jpg"
  },
  {
    title: "Zootopia(2016)",
    genre: "Animation",
    classification: "PG",
    duration: 108,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/9LRFNLthb0jfWC0HUDUWjYgpP9F.jpg"
  },
  {
    title: "Encanto(2021)",
    genre: "Musical",
    classification: "PG",
    duration: 102,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg"
  },
  {
    title: "Brave (2012)",
    genre: "Adventure",
    classification: "PG",
    duration: 93,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/L6qqU6Q3k4MmPojncNbT43FSTL.jpg"
  },
  {
    title: "Tangled(2010)",
    genre: "Animation",
    classification: "PG",
    duration: 100,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/cWYK5KEe6MqHvbfp5cvCXAmkGLx.jpg"
  },
  {
    title: "Beauty and the Beast (2017)",
    genre: "Fantasy",
    classification: "G",
    duration: 84,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/2HjngGzVK3NTzptEtsT8E0Hi3ZB.jpg"
  },
  {
    title: "The Incredibles (2004)",
    genre: "Action",
    classification: "PG",
    duration: 115,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg"
  },
  {
    title: "Big Hero 6 (2014)",
    genre: "Sci-Fi",
    classification: "PG",
    duration: 102,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/2mxS4wUimwlLmI1xp6QW6NSU361.jpg"
  },
  {
    title: "Luca (2021)",
    genre: "Animation",
    classification: "PG",
    duration: 95,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/9x4i9uKGXt8IiiIF5Ey0DIoY738.jpg"
  },
  {
    title: "Turning Red (2022)",
    genre: "Comedy",
    classification: "PG",
    duration: 100,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg"
  },
  {
    title: "Soul (2020)",
    genre: "Drama",
    classification: "PG",
    duration: 100,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/pEz5aROvfy5FBW1OTlrDO3VryWO.jpg"
  },
  {
    title: "Wreck-It Ralph (2012)",
    genre: "Comedy",
    classification: "PG",
    duration: 101,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/zWoIgZ7mgmPkaZjG0102BSKFIqQ.jpg"
  },
  {
    title: "Inside Out (2015)",
    genre: "Adventure",
    classification: "PG",
    duration: 95,
    totalCopies: 5,
    availableCopies: 5,
    posterUrl: "https://www.themoviedb.org/t/p/w1280/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Movie.deleteMany();
    await Movie.insertMany(movies);
    console.log("Movies are all set!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
