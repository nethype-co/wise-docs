---
title: "How to set up an editorial section"
sidebar_label: "How to set up an editorial section"
description: "Build an Editorial section step by step: a banner on top, a gradient that blends it into the content, and products, grids or text stacked below."
sidebar_position: 2
displayed_sidebar: tutorialSidebar
sidebar_custom_props:
  hidden: true
---

The [Editorial](/sections/banners/editorial-section) section lets you tell one story in one block of the page: a large image or video at the top, and products, image tiles or text right below it, on a shared background. In this guide you will build one from scratch and see how the Editorial sections on the Wise and Monsoon demo home pages are put together.

For every single setting, see the full reference in the [Editorial](/sections/banners/editorial-section) article.

## What you can build

Here are the Editorial sections from the Wise and Monsoon home pages. All four use the same section with different blocks below the banner. They are only examples: you can mix any of the content blocks in any order, so there are many more ways to build this section. See [Step 4](#step-4-add-content-below-the-banner) for all the blocks you can use.

### Wise preset

**A product showcase:** a banner with a heading and a button, and a slider of product cards below it.

![Editorial section with a banner of two runners and a slider of four product cards below](/img/docs/sections/editorial-guide-products.jpg)

**A brand story:** a banner with a centered heading, two tiles with text, a heading, and a row of ingredient tiles that open a pop-up window.

![Editorial section with a banner of a woman holding a jar, two content tiles, a heading and five ingredient tiles](/img/docs/sections/editorial-guide-story.jpg)

### Monsoon preset

**A campaign collage:** a full-width banner with a heading and two buttons, and a collage below it: one large tile on the right and two smaller tiles on the left, each with its own text and button.

![Editorial section with a portrait banner, a heading and two buttons, and a collage of three tiles on a dark background](/img/docs/sections/editorial-guide-monsoon-collage.jpg)

**Numbered steps:** a full-width banner with a heading and two buttons, and a row of three image tiles with short numbered labels below it.

![Editorial section with a close-up banner, the heading The Art of Complexion, and three image tiles labeled 01 Prep, 02 Perfect and 03 Define](/img/docs/sections/editorial-guide-monsoon-grid.jpg)

## Step 1: Add the section

1. In your Shopify admin, go to **Online Store > Themes** and click **Customize** next to Wise.
2. Open the page you want to change, for example **Home page**.
3. Click **Add section**, open **Banners** and choose **Editorial**.

The section starts with a banner holding a subheading, a heading and a button, a **Gradient**, and a **Multicolumn container** with four columns below. Keep the blocks you need and remove the rest later.

{/* TODO: screenshot of the Editorial section expanded in the theme editor sidebar */}

## Step 2: Set up the banner

The video below shows the whole setup of the brand story section: the section colors, the banner image and height, the subheading and heading, and the gradient from [Step 3](#step-3-blend-the-banner-into-the-content).

<div className="desktop-video">
  <video src="/img/docs/sections/editorial-banner.mp4" controls muted playsInline preload="metadata" aria-label="Setting up the banner of an Editorial section in the theme editor" />
</div>

Click the **Banner content** block.

1. Under **Desktop version**, set **Media type** to **Image** or **Video** and upload your media.
2. Under **Section height**, choose **Adapt to media** to show the whole image, or **Fixed height** to set the height yourself.
3. Set **Text vertical position** and **Text alignment**. The product showcase above has its text on the left, the brand story has it at the top, centered, and both Monsoon sections have it at the bottom, centered.
4. Edit the **Subheading**, **Heading** and **Button** blocks inside the Banner content. Remove the button if the banner only introduces the content below, or add a second one, as in the Monsoon sections.
5. Under **Mobile version**, turn on **Show different media on mobile** if your image does not work in a tall phone screen, and upload a portrait version.

:::tip
Choose an image with calm space where the text sits, and with a plain bottom edge. The bottom of the image is where it blends into the content below in the next step.
:::

If the Editorial section is the first section on the page, turn on **Optimize loading if this is the first section on the page** under **Optimization**.

## Step 3: Blend the banner into the content

What makes an Editorial section look like one piece is the soft fade from the banner into the area below it. You set it in two places:

1. Click the section name and, under **Colors**, set **Content background**. This color fills the banner and the stack of content below it.
2. Click the **Gradient** block and set **Bottom color** to the same color as **Content background**.
3. Raise **Bottom fade size** until the bottom of the image melts into the background. Start low and raise it step by step: the brand story section uses 15%, a busy image may need more.

All the sections above use this: the runners fade into a light gray area with the product cards, the woman with the jar fades into a pale green, and the Monsoon banners fade into a dark navy and a warm brown.

* **Text hard to read on the banner?** Set a **Top color** in the Gradient block for a fade at the top edge, or a **Base color** with low opacity to tint the whole image.
* **No fade wanted?** Leave all Gradient colors empty.

:::note
The Gradient block only paints the banner. To color the content below, use **Content background** or **Content background gradient** in the section settings.
:::

## Step 4: Add content below the banner

The video below continues the brand story section: it adds a **Grid view container** with two tiles, a **Rich text** heading and a **Grid view with modal** with ingredient tiles that open a pop-up window.

<div className="desktop-video">
  <video src="/img/docs/sections/editorial-section.mp4" controls muted playsInline preload="metadata" aria-label="Adding content blocks below the banner of an Editorial section in the theme editor" />
</div>

Everything you add at the section level with **Add block** is stacked below the banner, in the order shown in the sidebar. Drag the blocks to change the order.

| You want to show | Add this block |
| --- | --- |
| Products from a collection, as a grid or a slider | **Products container** |
| A heading, text and a button | **Rich text** |
| Columns with an image and text each | **Multicolumn container** |
| Image or video tiles with text on top | **Grid view container** |
| Tiles that open more content in a side drawer | **Grid view with drawer** |
| Tiles that open more content in a pop-up window | **Grid view with modal** |
| One large image next to smaller ones | **Collage container** |
| A row of icons with short benefits | **Features list** |
| A line or space between blocks | [Separator](/blocks/separator) |

To remove the preset's **Multicolumn container**, click it and then **Remove block** at the bottom of its settings.

### Example: product showcase

To build the first section from the screenshots:

1. In the **Banner content**, set the subheading (*Wise favorites*), the heading (*Our Most-Loved Products*) and a button that links to the collection.
2. Remove the **Multicolumn container** and add a **Products container**.
3. In the Products container, pick a **Collection**, or choose **Products** by hand.
4. Under **Desktop version**, set **Layout** to **Slider** and **Items per row** to 4. Under **Mobile version**, choose how many cards show on phones.
5. Expand the container and click **Product card** to choose what each card shows, for example **Quick buy**. See [How to set up a product card](/guides/how-to-set-up-a-product-card).

### Example: brand story

To build the second section:

1. In the **Banner content**, set **Text vertical position** to the top and **Text alignment** to center, and keep only a subheading and a heading.
2. Add a **Grid view container** with two **Grid items**. Give each one an image or a video, a heading, a text and a button.
3. Add a **Rich text** block with a heading, such as *Ingredients You Can Verify*. Remove its text and button blocks if you only need the heading.
4. Add a **Grid view with modal** block. Add one tile per ingredient, give it an image and a title, and fill its pop-up window with text and media.

### Example: campaign collage (Monsoon)

To build the first Monsoon section:

1. In the section settings, turn on **Make section full width (desktop)** so the banner runs edge to edge.
2. In the **Banner content**, set **Text vertical position** to the bottom and **Text alignment** to center. Add a subheading, a heading and two buttons, for example one to a quiz and one to your products.
3. Set a dark **Content background** and the same color as the **Bottom color** of the Gradient, so the banner fades into the area with the tiles.
4. Remove the **Multicolumn container** and add a **Collage container**. Set **Large image position** to the right.
5. Add three **Grid items** to the collage. The first one becomes the large tile. Give each one an image, a heading, a text and a button.

### Example: numbered steps (Monsoon)

To build the second Monsoon section:

1. Set up the banner as in the previous example: full width, text at the bottom and centered, a subheading, a heading and two buttons.
2. Set a warm **Content background** and match the Gradient's **Bottom color** to it.
3. Remove the **Multicolumn container** and add a **Grid view container**. Under **Desktop version**, set **Items per row** to 3.
4. Add three **Grid items**. Give each one an image and a short label as its heading, such as *01 / Prep*, *02 / Perfect* and *03 / Define*, and set the text position to the top left.

## Step 5: Check mobile and spacing

Switch to the mobile preview in the top bar of the theme editor and check the section on a phone.

* **Text covers the image on mobile?** In the **Banner content**, turn on **Show content below media on mobile**. The text then moves under the image, on its own background.
* **Too many items in a row?** Each container block has a **Mobile version** with its own **Layout** and **Items per row**. A **Slider** with one or two items per row is often easiest to use on a phone.
* **Want the section edge to edge?** In the section settings, turn on **Make section full width (desktop)** or **Make section full width (mobile)**.
* **Space above or below the section:** Set **Distance top** and **Distance bottom** under **Section spacing**, and turn on **Show custom mobile spacing** for different values on mobile.

Click **Save** when you are done.

## Troubleshooting

* **The "View all" button in the Products container does not show:** The button only appears when the collection has more products than **Products to show**.
* **There is a visible line between the banner and the content:** The **Bottom color** of the Gradient and the **Content background** are not exactly the same color. Copy the color code from one to the other.
* **The custom play and mute buttons on a video do nothing:** They only work with a video uploaded to Shopify, not with a YouTube or Vimeo link.

## Related articles

* [Editorial](/sections/banners/editorial-section): every setting of the section
* [Editorial banner](/sections/banners/editorial-banner): the same blocks on top of one background image
* [Home page map](/getting-started/home-page-map): see where the Editorial sections sit on the Wise and Monsoon home pages
* [How sections and blocks work in Wise](/getting-started/sections-and-blocks)
