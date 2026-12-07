import type { RepoProps } from "../types/Repo.ts";

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import BackBtn from "../components/BackBtn.tsx";
import Loader from "../components/Loader.tsx";

import classes from "./Repos.module.css";

const Repos = () => {
  const { username } = useParams();

  const { repos, setRepos } = useState<RepoProps[] | [] | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadRepos = async function (username: string) {
      setIsLoading(true);

      const res = await fetch(`https://api.github.com/users/${username}/repos`);

      const data = await res.json();
      
      setIsLoading(false);

      console.log(data);
    };

    loadRepos(username);
  }, []);

  return (
    <div>
      <BackBtn />
      <div>Repos {username}</div>
    </div>
  );
};

export default Repos;
