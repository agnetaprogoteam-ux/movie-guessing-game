'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  overview: string;
}

export default function Home() {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [guess, setGuess] = useState('');
  const [reveals, setReveals] = useState(0);
  const [result, setResult] = useState<'correct' | ''>('');

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
        );
        const data = await res.json();
        const random =
          data.results[Math.floor(Math.random() * data.results.length)];
        setMovie(random);
      } catch (error) {
        console.error('Failed to fetch movie:', error);
      }
    };

    fetchMovie();
  }, []);

  const handleGuess = () => {
    if (!movie) return;

    if (guess.toLowerCase().trim() === movie.title.toLowerCase().trim()) {
      setResult('correct');
    } else {
      setReveals((prev) => Math.min(prev + 1, 4));
    }

    setGuess('');
  };

  return (
    <div className={styles.app}>
      <h1>🎬 Guess the Movie</h1>

      {movie && (
        <>
          <div
            className={`${styles.poster} ${styles['blur-' + (4 - reveals)]}`}
          >
            <Image
              src={`${IMAGE_BASE}${movie.poster_path}`}
              alt="Guess the movie"
              width={300}
              height={450}
              className={styles.image}
              priority
            />
          </div>

          <input
            className={styles.guessInput}
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Your guess..."
          />
          <button className={styles.guessButton} onClick={handleGuess}>
            Submit
          </button>

          {result === 'correct' && (
            <div className={styles.result}>
              ✅ Correct! It was <strong>{movie.title}</strong>!
            </div>
          )}
        </>
      )}
    </div>
  );
}
