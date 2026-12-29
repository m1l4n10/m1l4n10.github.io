// Edit these lists to add or remove languages and technologies.
const languages = [
    { name: 'JavaScript', icon: 'javascript', tone: 'javascript' },
    { name: 'HTML', icon: 'html5', tone: 'html' },
    { name: 'CSS', icon: 'css', tone: 'css' },
    { name: 'TypeScript', icon: 'typescript', tone: 'typescript' },
    { name: 'Python', icon: 'python', tone: 'python' },
];

const technologies = [
    { name: 'Next.js', icon: 'nextdotjs', tone: 'next' },
    { name: 'Node.js', icon: 'nodedotjs', tone: 'node' },
    { name: 'Vercel', icon: 'vercel', tone: 'vercel' },
    { name: 'Cloudflare', icon: 'cloudflare', tone: 'cloudflare' },
    { name: 'GitHub', icon: 'github', tone: 'github' },
    { name: 'Raspberry Pi OS', icon: 'raspberrypi', tone: 'raspberry' },
    { name: 'Git', icon: 'git', tone: 'git' },
    { name: 'Linux', icon: 'linux', tone: 'linux' },
    { name: 'Docker', icon: 'docker', tone: 'docker' },
    { name: 'Terminal', icon: 'terminal', tone: 'terminal' },
    { name: 'SSH', icon: 'ssh', tone: 'ssh' },
    { name: 'VNC', icon: 'vnc', tone: 'vnc' },
];

const socialLinks = [
    { name: 'GitHub', icon: 'github', tone: 'github', href: 'https://github.com/m1l4n10' },
    { name: 'Discord', icon: 'discord', tone: 'discord', href: 'https://discord.com/users/1215682123219079259' },
    { name: 'Instagram', icon: 'instagram', tone: 'instagram', href: 'https://www.instagram.com/milan_.1410/' },
];

const MARQUEE_PIXELS_PER_SECOND = 27;
const ICON_SPRITE_URL = new URL('../icons/brand-icons.svg', import.meta.url).href;

function createIcon(iconName, className) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');

    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    use.setAttribute('href', `${ICON_SPRITE_URL}#${iconName}`);
    svg.append(use);

    return svg;
}

function renderStackMarquee(containerId, items) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.error(`Technology marquee container "#${containerId}" was not found.`);
        return;
    }

    if (items.length === 0) {
        container.remove();
        return;
    }

    const track = document.createElement('div');
    track.className = 'stack-marquee__track';

    const group = document.createElement('ul');
    group.className = 'stack-marquee__group';
    group.setAttribute('aria-label', items.map((item) => item.name).join(', '));

    const createChip = (item) => {
        const listItem = document.createElement('li');
        listItem.className = 'stack-chip';

        const icon = createIcon(item.icon, `stack-chip__icon stack-chip__icon--${item.tone}`);

        const name = document.createElement('span');
        name.textContent = item.name;

        listItem.append(icon, name);
        return listItem;
    };

    track.append(group);
    container.append(track);

    const fillAndRepeatGroup = () => {
        group.replaceChildren(...items.map(createChip));

        while (group.scrollWidth < container.clientWidth) {
            items.forEach((item) => {
                const repeatedChip = createChip(item);
                repeatedChip.setAttribute('aria-hidden', 'true');
                group.append(repeatedChip);
            });
        }

        track.style.setProperty('--marquee-duration', `${group.scrollWidth / MARQUEE_PIXELS_PER_SECOND}s`);
        const repeatedGroup = group.cloneNode(true);
        repeatedGroup.setAttribute('aria-hidden', 'true');
        repeatedGroup.removeAttribute('aria-label');
        track.replaceChildren(group, repeatedGroup);
    };

    fillAndRepeatGroup();
    new ResizeObserver(fillAndRepeatGroup).observe(container);
}

function renderSocialLinks() {
    const container = document.getElementById('socials');

    if (!container) {
        console.error('Social links container "#socials" was not found.');
        return;
    }

    socialLinks.forEach((link) => {
        const element = document.createElement(link.href ? 'a' : 'span');
        element.className = 'hero-link';

        if (link.separated) {
            element.classList.add('hero-link--separated');
        }

        if (link.id) {
            element.id = link.id;
        }

        const icon = createIcon(link.icon, `hero-link__icon hero-link__icon--${link.tone}`);

        element.append(icon, document.createTextNode(link.name));

        if (link.href) {
            element.href = link.href;

            if (link.href.startsWith('https://')) {
                element.target = '_blank';
                element.rel = 'noopener noreferrer';
            }
        } else {
            element.setAttribute('aria-disabled', 'true');
            element.title = 'Add this URL in assets/js/main.js';
        }

        container.append(element);
    });
}

renderStackMarquee('language-marquee', languages);
renderStackMarquee('technology-marquee', technologies);
renderSocialLinks();
