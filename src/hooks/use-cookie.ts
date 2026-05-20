import Cookies from 'js-cookie';

interface CookieOptions {
  expires?: number | Date;
}

const setCookie = (key: string, value: string, options?: CookieOptions) => {
  Cookies.set(key, value, options);
};

const getCookie = (key: string) => {
  return Cookies.get(key);
};

export { getCookie, setCookie };
