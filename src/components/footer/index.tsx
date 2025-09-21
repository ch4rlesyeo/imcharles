import { IoLogoGithub, IoLogoInstagram, IoLogoLinkedin } from 'react-icons/io5';

interface IExternalLinkProps {
  href: string;
  label: string;
}

const ExternalLink: FC<IExternalLinkProps> = (props) => {
  const { href, label } = props;

  return (
    <a className="underline" href={href} target="__blank">
      {label}
    </a>
  );
};

const Footer: FC = () => {
  return (
    <div className="flex flex-row justify-between py-4">
      <div />
      <div className="flex- flex-col justify-center">
        <div className="flex flex-row justify-center gap-4">
          <a href="https://www.instagram.com/charlesyeo92/" target="__blank">
            <IoLogoInstagram size={24} />
          </a>
          <a
            href="https://github.com/ch4rlesyeo/imcharles-website"
            target="__blank"
          >
            <IoLogoGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/charles-yeo-9125b6138/"
            target="__blank"
          >
            <IoLogoLinkedin size={24} />
          </a>
        </div>
        <div>
          <div className="text-xs text-zinc-400 mt-4">
            Built with <ExternalLink href="https://v0.app/" label="v0.app" />{' '}
            and <ExternalLink href="https://claude.ai/" label="claude.ai" />
          </div>
        </div>
      </div>
      <div />
    </div>
  );
};

export default Footer;
