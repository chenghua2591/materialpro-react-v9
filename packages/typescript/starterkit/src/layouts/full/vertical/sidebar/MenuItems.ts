import { uniqueId } from 'lodash';

interface MenuitemsType {
  [x: string]: any;
  id?: string;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: any;
  href?: string;
  children?: MenuitemsType[];
  chip?: string;
  chipColor?: string;
  variant?: string;
  external?: boolean;
}

const Menuitems: MenuitemsType[] = [
  {
    navlabel: true,
    subheader: 'Home',
  },

  {
    id: uniqueId(),
    title: 'Starter Page',
    icon: 'solar:home-smile-linear',
    href: '/sample-page',
  },

  {
    navlabel: true,
    subheader: 'Other',
  },
  {
    id: uniqueId(),
    title: 'Menu Level',
    icon: 'solar:align-left-linear',
    href: '/menulevel/',
    children: [
      {
        id: uniqueId(),
        title: 'Level 1',
        icon: 'solar:stop-circle-line-duotone',
        href: '/l1',
      },
      {
        id: uniqueId(),
        title: 'Level 1.1',
        icon: 'solar:stop-circle-line-duotone',
        href: '/l1.1',
        children: [
          {
            id: uniqueId(),
            title: 'Level 2',
            icon: 'solar:stop-circle-line-duotone',
            href: '/l2',
          },
          {
            id: uniqueId(),
            title: 'Level 2.1',
            icon: 'solar:stop-circle-line-duotone',
            href: '/l2.1',
            children: [
              {
                id: uniqueId(),
                title: 'Level 3',
                icon: 'solar:stop-circle-line-duotone',
                href: '/l3',
              },
              {
                id: uniqueId(),
                title: 'Level 3.1',
                icon: 'solar:stop-circle-line-duotone',
                href: '/l3.1',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default Menuitems;
