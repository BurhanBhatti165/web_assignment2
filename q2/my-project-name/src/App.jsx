import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import MovieList from "./components/MovieList.jsx";
import Counter from "./components/Counter.jsx";
import Profile from "./components/Profile.jsx";
import FeedbackForm from "./components/FeedbackForm.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="movies" element={<MovieList />} />
          <Route path="counter" element={<Counter />} />
          <Route path="profile" element={<Profile />} />
          <Route path="feedback" element={<FeedbackForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}