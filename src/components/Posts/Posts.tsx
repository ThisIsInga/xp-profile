
import style from './Posts.module.css';
import avatar from './../../assets/Profile/user_picture.jpg';
import type { Lang } from '../../App';
import MusicPlayer from './../MusicPlayer/MusicPlayer';
import music from './../../assets/Music/Grimes.mp3';
import { useState, useEffect } from 'react';

type LocalizedString = { ru: string; en: string };

interface PostLink {
  url: string;
  description?: LocalizedString;
}

export interface PostData {
  id: number;
  name: LocalizedString;
  handle: string;
  time: LocalizedString;
  text: LocalizedString;
  links?: PostLink[];
  image?: string;
  gif?: string;
  music?: {
    url: string;
    title: LocalizedString;
    artist: LocalizedString;
  };
  likes: number;
  replies: number;
  reposts: number;
}

interface PostsProps {
  lang: Lang;
}

interface PostProps {
  post: PostData;
  lang: Lang;
}

const posts: PostData[] = [
  {
    id: 1,
    name: { ru: 'Инга', en: 'Inga' },
    handle: '@this_is_inga',
    time: { ru: '12 июня 2011', en: 'June 12, 2011' },
    text: {
      ru: '♥♥♥ МОИ КОНТАКТЫ!!! ♥♥♥\n\nНе забываем улыбаться, ведь жизнь прекрасна!!! :333',
      en: '♥♥♥ GOOD EVENING, MY DEARS!!! ♥♥♥\n\nDon’t forget to smile, life is beautiful!!! :333',
    },
    links: [
      {
        url: 'https://t.me/This_Is_Inga',
        description: { ru: '♥ ТЕЛЕГРАММ ♥', en: '♥ TELEGRAMM ♥' },
      },
      {
        url: 'https://discord.com/users/1499002331490947242',
        description: { ru: '☆ ДИСКОРД ☆', en: '☆ DISCORD ☆' },
      },
      {
        url: 'https://steamcommunity.com/id/this_is_inga/',
        description: { ru: '☆ СТИМ ☆', en: '☆ STEAM ☆' },
      },
      {
        url: 'https://komsomolsk-na-amure.hh.ru/resume/93cb8b91ff0fd75b340039ed1f484470505157?hhtmFrom=profile',
        description: { ru: '☆ МОЁ РЕЗЮМЕ ☆', en: '☆ MY RESUME ☆' },
      },
      {
        url: 'https://github.com/ThisIsInga',
        description: { ru: '☆ GITHUB ☆', en: '☆ GITHUB ☆' },
      },
      {
        url: 'https://www.youtube.com/@This_Is_Inga',
        description: { ru: '♥ ЮТУБ КАНАЛ ♥', en: '♥ YOUTUBE ♥' },
      },
    ],
    gif: 'https://img88.glitterfy.com/26332/glitterfy602541566088.gif',
    likes: 340,
    replies: 56,
    reposts: 89,
  },
  {
    id: 2,
    name: { ru: 'Инга', en: 'Inga' },
    handle: '@this_is_inga',
    time: { ru: '12 июня 2011', en: 'June 12, 2011' },
    text: {
      ru: '♥♥♥ Моя любимая песня! ♥♥♥ :333',
      en: '♥♥♥ My favorite song ♥♥♥ :333',
    },
    music: {
      url: music,
      title: {
        ru: 'Без названия',
        en: 'Untitled',
      },
      artist: {
        ru: 'Неизвестный',
        en: 'Unknown',
      },
    },
    likes: 285,
    replies: 50,
    reposts: 78,
  },
];

function Post({ post, lang }: PostProps) {
  const media = post.gif ?? post.image;

  const storageKey = `post-liked-${post.id}`;

  const [liked, setLiked] = useState(() => {
    if (typeof window === 'undefined') return false;

    return localStorage.getItem(storageKey) === 'true';
  });

  useEffect(() => {
    localStorage.setItem(storageKey, String(liked));
  }, [liked, storageKey]);

  const handleLike = () => {
    setLiked((prev) => !prev);
  };

  return (
    <div className={style.message}>
      <div className={style.messageAvatar}>
        <img src={avatar} alt="Avatar" />
      </div>

      <div className={style.messageInfo}>
        <div className={style.messageInfoUser}>
          <div className={style.messageUserName}>
            <span>{post.name[lang]}</span>
            <span className={style.handle}>{post.handle}</span>
          </div>

          <div className={style.userTime}>
            <p>{post.time[lang]}</p>
          </div>
        </div>

        <div className={style.messageInfoText}>
          <p>{post.text[lang]}</p>
          <br />
        </div>

        {post.links?.map((link, index) => (
          <div key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.description?.[lang] || link.url}
            </a>
          </div>
        ))}

        {media && (
          <div className={style.messageInfoImg}>
            <img src={media} alt="Изображение" />
          </div>
        )}

        {post.music && (
          <MusicPlayer
            url={post.music.url}
            title={post.music.title[lang]}
            artist={post.music.artist[lang]}
          />
        )}

        <div className={style.messageInfoFeedback}>
          <button
            type="button"
            className={`${style.feedbackLike} ${liked ? style.liked : ''}`}
            onClick={handleLike}
            aria-label={liked ? 'Убрать лайк' : 'Поставить лайк'}
            aria-pressed={liked}
          >
            {post.likes + (liked ? 1 : 0)}
          </button>

          <p className={style.feedbackReply}>
            {post.replies}
          </p>

          <p className={style.feedbackExport}>
            {post.reposts}
          </p>
        </div>
      </div>
    </div>
  );
}

function Posts({ lang }: PostsProps) {
  return (
    <div className={style.postsUser}>
      {posts.map((post) => (
        <Post key={post.id} post={post} lang={lang} />
      ))}
    </div>
  );
}

export default Posts;
