export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 이미지 경로 */
  image: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

// TODO: 보여 주기용 더미 값입니다. 위의 프로필과 아래 링크를 실제 내용으로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
