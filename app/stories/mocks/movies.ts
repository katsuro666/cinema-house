import type { MovieDetails200 } from '~/api/generated/model'

export const mockMovies = [
  {
    id: 1,
    title: 'Интерстеллар',
    vote_average: 8.6,
    genre_ids: [1, 5, 4],
    poster_path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg'
  },
  {
    id: 2,
    title: 'Начало',
    vote_average: 8.4,
    genre_ids: [7, 4, 1],
    poster_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg'
  },
  {
    id: 3,
    title: 'Дюна: Часть вторая',
    vote_average: 8.3,
    genre_ids: [2, 6, 5],
    poster_path: '/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg'
  },
  {
    id: 4,
    title: 'Оппенгеймер',
    vote_average: 8.1,
    genre_ids: [3, 5, 4],
    poster_path: '/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'
  },
  {
    id: 5,
    title: 'Бегущий по лезвию 2049',
    vote_average: 7.6,
    genre_ids: [2, 1, 3],
    poster_path: '/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'
  }
]

export const mockCollections = [
  {
    id: 101,
    title: 'Японские мультфильмы',
    poster_path: '/etqr6fOOCXQOgwrQXaKwenTSuzx.jpg'
  },
  {
    id: 102,
    title: 'Сатирические мультсериалы',
    poster_path: '/eV3XnUul4UfIivz3kxgeIozeo50.jpg'
  },
  {
    id: 103,
    title: 'Киберпанк и антиутопии',
    poster_path: '/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'
  },
  {
    id: 104,
    title: 'Культовые триллеры',
    poster_path: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'
  },
  {
    id: 105,
    title: 'Лучшие драмы',
    poster_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg'
  }
]

export const mockMovieDetails: MovieDetails200 = {
  id: 157336,
  title: 'Интерстеллар',
  vote_average: 8.6,
  release_date: '2014-11-05',
  runtime: 169,
  backdrop_path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
  genres: [
    { id: 1, name: 'Приключения' },
    { id: 2, name: 'Драма' },
    { id: 3, name: 'Фантастика' }
  ],
  production_countries: [
    { iso_3166_1: 'US', name: 'США' },
    { iso_3166_1: 'GB', name: 'Великобритания' }
  ]
}
