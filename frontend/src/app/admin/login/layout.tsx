import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ورود · آریو کنسول',
  description: 'ورود به پنل مدیریت آریو قند',
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
