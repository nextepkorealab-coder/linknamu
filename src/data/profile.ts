export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 이미지 경로 */
  image: string;
};

export type LinkItem = {
  id: string;
  title: string;
  emoji: string;
  url: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/night-hero.svg",
};

// TODO: 보여 주기용 더미 값입니다. 아래 링크를 실제 내용으로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", emoji: "💻", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", emoji: "💼", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", emoji: "✍️", url: "https://example.com/blog" },
];
