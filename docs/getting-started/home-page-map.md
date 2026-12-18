---
title: "Home page map"
sidebar_label: "Home page map"
description: "Interactive screenshots of the Wise and Monsoon home pages: point at any part of the page to see which section it is and open its article."
sidebar_position: 5
---

import PageMap from '@site/src/components/PageMap';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Home page map

Every part of a Wise home page is a section you can add, edit and reuse on other pages. Use the screenshots below to find out what a part of the page is called and where to read about it. Pick the preset you installed: **Wise** or **Monsoon**. See [Installing and choosing a preset](/getting-started/installing-and-choosing-a-preset).

* **Point at the screenshot** to outline a section and see its name. Click it to open the article about that section.
* **Click a number in the list** under the screenshot to scroll to that section.

<Tabs groupId="preset" queryString>
<TabItem value="wise" label="Wise" default>

<PageMap
  src="/img/docs/home-page-map-wise-desktop.jpg"
  alt="The Wise preset home page on desktop, from the announcement bar at the top to the footer"
  areas={[
    {top: 0, height: 0.3, label: 'Announcement bar', href: '/header-footer/announcement-bar'},
    {top: 0.3, height: 0.62, label: 'Header', href: '/header-footer/header'},
    {top: 0.92, height: 6.04, label: 'Image banner', href: '/sections/banners/image-banner'},
    {top: 6.96, height: 0.49, label: 'Scrolling text banner', href: '/sections/banners/scrolling-text-banner'},
    {top: 7.45, height: 2.92, label: 'Metrics banner', href: '/sections/text/metric-banner'},
    {top: 10.37, height: 8.29, label: 'Editorial', href: '/sections/banners/editorial-section'},
    {top: 18.66, height: 3.34, label: 'Scroll fill text', href: '/sections/text/scroll-fill-text'},
    {top: 22, height: 5.91, label: 'Product benefits', href: '/sections/storytelling/benefits-product'},
    {top: 27.91, height: 2.27, label: 'Collection list', href: '/sections/collections/collection-list'},
    {top: 30.18, height: 11.07, label: 'Editorial', href: '/sections/banners/editorial-section'},
    {top: 41.25, height: 5.85, label: 'Testimonial video reels', href: '/sections/testimonials/video-reels-with-testimonial'},
    {top: 47.1, height: 4.22, label: 'Slideshow', href: '/sections/banners/slideshow'},
    {top: 51.32, height: 5.79, label: 'Grid view', href: '/sections/storytelling/grid-view'},
    {top: 57.11, height: 1.07, label: 'Rich text', href: '/sections/text/rich-text'},
    {top: 58.18, height: 6.81, label: 'Orbit carousel', href: '/sections/banners/orbit-carousel'},
    {top: 64.99, height: 5.65, label: 'Expert testimonial', href: '/sections/testimonials/expert-testimonial'},
    {top: 70.64, height: 1.22, label: 'Brands', href: '/sections/storytelling/brands'},
    {top: 71.86, height: 7.4, label: 'Parallax section', href: '/sections/storytelling/parallax'},
    {top: 79.26, height: 6.45, label: 'Blog posts', href: '/sections/blog/blog-posts'},
    {top: 85.71, height: 5.98, label: 'Image with text', href: '/sections/storytelling/image-with-text'},
    {top: 91.69, height: 4.3, label: 'Newsletter with image', href: '/sections/forms/newsletter-with-image'},
    {top: 95.99, height: 0.66, label: 'Features banner', href: '/sections/storytelling/features-banner'},
    {top: 96.65, height: 3.35, label: 'Footer', href: '/header-footer/footer'},
  ]}
/>

:::note
The screenshot shows the **Wise** preset. Two things on it differ from what you see while browsing the store:

* The [Parallax section](/sections/storytelling/parallax) is much taller on the live page, because its images move as customers scroll. The screenshot shows one moment of that animation.
* The home page template also has a second **Editorial** section that is hidden by default, so it does not appear on the screenshot.
:::

</TabItem>
<TabItem value="monsoon" label="Monsoon">

<PageMap
  src="/img/docs/home-page-map-monsoon-desktop.jpg"
  alt="The Monsoon preset home page on desktop, from the announcement bar at the top to the footer"
  areas={[
    {top: 0, height: 0.27, label: 'Announcement bar', href: '/header-footer/announcement-bar'},
    {top: 0.27, height: 0.6, label: 'Header', href: '/header-footer/header'},
    {top: 0.87, height: 4.96, label: 'Slideshow', href: '/sections/banners/slideshow'},
    {top: 5.83, height: 5.73, label: 'Featured collections tabs', href: '/sections/collections/featured-collections-tabs'},
    {top: 11.56, height: 8.27, label: 'Orbit carousel', href: '/sections/banners/orbit-carousel'},
    {top: 19.83, height: 11.68, label: 'Editorial', href: '/sections/banners/editorial-section'},
    {top: 31.51, height: 5.59, label: 'Shop the look', href: '/sections/storytelling/shop-the-look'},
    {top: 37.1, height: 5.36, label: 'Image banner', href: '/sections/banners/image-banner'},
    {top: 42.46, height: 2.39, label: 'Metrics banner', href: '/sections/text/metric-banner'},
    {top: 44.85, height: 6.04, label: 'Testimonial video reels', href: '/sections/testimonials/video-reels-with-testimonial'},
    {top: 50.89, height: 5.94, label: 'Editorial banner', href: '/sections/banners/editorial-banner'},
    {top: 56.83, height: 6.06, label: 'Grid view', href: '/sections/storytelling/grid-view'},
    {top: 62.89, height: 0.94, label: 'Brands', href: '/sections/storytelling/brands'},
    {top: 63.83, height: 9.43, label: 'Editorial', href: '/sections/banners/editorial-section'},
    {top: 73.26, height: 4.73, label: 'Image banner', href: '/sections/banners/image-banner'},
    {top: 77.99, height: 3.75, label: 'Testimonials', href: '/sections/testimonials/testimonials-section'},
    {top: 81.74, height: 4.27, label: 'Collection list', href: '/sections/collections/collection-list'},
    {top: 86.01, height: 2.91, label: 'Rich text', href: '/sections/text/rich-text'},
    {top: 88.92, height: 5.68, label: 'Image with text', href: '/sections/storytelling/image-with-text'},
    {top: 94.6, height: 1.12, label: 'Features banner', href: '/sections/storytelling/features-banner'},
    {top: 95.72, height: 4.28, label: 'Footer', href: '/header-footer/footer'},
  ]}
/>

:::note
The screenshot shows the **Monsoon** preset. Its home page uses many of the same sections as Wise, in a different order and style, and adds [Featured collections tabs](/sections/collections/featured-collections-tabs), [Shop the look](/sections/storytelling/shop-the-look), [Editorial banner](/sections/banners/editorial-banner) and [Testimonials](/sections/testimonials/testimonials-section).
:::

</TabItem>
</Tabs>

## Where the sections live in the theme editor

The sections on the map belong to three groups in the theme editor sidebar:

* **Header group:** [Announcement bar](/header-footer/announcement-bar) and [Header](/header-footer/header). They are shared by every page of your store.
* **Template:** everything between the header and the footer. These sections belong to the home page only.
* **Footer group:** [Features banner](/sections/storytelling/features-banner) and [Footer](/header-footer/footer). They are also shared by every page.

In Monsoon, the template and the footer group also hold a few **Rich text** sections that take up no visible space on the page, so they are not marked on the map.

In the sidebar some sections carry a custom name instead of their type. For example, in the Wise preset the [Rich text](/sections/text/rich-text) section is called **Button**, and the [Image with text](/sections/storytelling/image-with-text) section is called **Image with collapsible menu**. The map uses section types, because that is what you look for in the **Add section** menu.

## Building a page like this

Every section on the map can be added to other pages too:

1. In the theme editor, open the page you want to change.
2. Click **Add section** and search for the section name you saw on the map.
3. Pick a preset. Many sections come in several versions. See [How sections and blocks work in Wise](/getting-started/sections-and-blocks#presets).
4. Replace the content with your own and click **Save**.

## Related articles

* [Setting up your homepage](/getting-started/setting-up-your-homepage)
* [Navigating the theme editor](/getting-started/navigating-the-theme-editor)
* [Installing and choosing a preset](/getting-started/installing-and-choosing-a-preset)
* [Sections](/sections)
