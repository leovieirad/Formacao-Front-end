import type { RepoProps } from "../types/Repo";

import { BsCodeSlash } from "react-icons/bs";
import { AiOutlineStar, AiOutlineFork } from "react-icons/ai";
import { RiGitRepositoryLine } from "react-icons/ri";

const Repo = ({
  name,
  language,
  html_url,
  forks_count,
  stargazers_count,
}: RepoProps) => {
  return (
    <div>
      <h3>{name}</h3>
      <p>
        <BsCodeSlash /> {language}
      </p>
      <p>
        <AiOutlineStar />
        <span>{stargazers_count}</span>
      </p>
      <p>
        <AiOutlineFork />
        <span>{forks_count}</span>
      </p>
      <a href={html_url} target="_blank">
        <span>Ver código</span>
        <RiGitRepositoryLine />
      </a>
    </div>
  );
};

export default Repo;
