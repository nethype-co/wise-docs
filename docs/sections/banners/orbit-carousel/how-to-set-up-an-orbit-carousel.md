---
title: "How to set up an orbit carousel"
sidebar_label: "How to set up an orbit carousel"
description: "Build an Orbit carousel step by step: prepare portrait images, fill the slides, shape the arc and set up autoplay, colors and mobile."
sidebar_position: 2
displayed_sidebar: tutorialSidebar
sidebar_custom_props:
  hidden: true
---

The [Orbit carousel](/sections/banners/orbit-carousel) section places portrait images on a curved arc that turns from slide to slide. The text of the centered slide is shown below the arc. In this guide you will build one from scratch and see how the carousels on the Wise and Monsoon demo home pages are put together.

For every single setting, see the full reference in the [Orbit carousel](/sections/banners/orbit-carousel) article.

## What you can build

Here are the Orbit carousels from the Wise and Monsoon home pages. Both use the same section with different images, slide text and colors. They are only examples: you can combine the settings in many other ways.

### Wise preset

**Product lines with lifestyle photos:** photos of people on a soft gradient background. Each slide shows the product line name as a link, with a short description below it.

![Orbit carousel with the heading Find Your Formula, lifestyle photos on a curved arc, and the centered slide Creatine Daily with a short description](/img/docs/sections/orbit-guide-wise.jpg)

### Monsoon preset

**Products as cutouts:** product photos on the same light gray as the section, so the products seem to float on the arc. Each slide shows a heading and a link button.

![Orbit carousel with the heading Color, Care and Everything Between, product cutouts on a curved arc, and the centered slide Your Glow, Only Better with a Get the glow link](/img/docs/sections/orbit-guide-monsoon.jpg)

## Step 1: Add the section

1. In your Shopify admin, go to **Online Store > Themes** and click **Customize** next to Wise.
2. Open the page you want to change, for example **Home page**.
3. Click **Add section**, open **Banners** and choose **Orbit carousel**.

The section starts with a **Header** holding a heading, and five **Orbit slide** blocks.

The video below shows the whole setup of the Monsoon carousel: the arc and spacing settings, the header with a subheading and a heading, and the slides with their images, headings and buttons. The steps below describe the same settings one by one.

<div className="desktop-video">
  <video src="/img/docs/sections/orbit.mp4" controls muted playsInline preload="metadata" aria-label="Setting up an Orbit carousel section in the theme editor" />
</div>

{/* TODO: screenshot of the Orbit carousel section expanded in the theme editor sidebar */}

## Step 2: Prepare your images

The arc shows several images at once, so they should look like a set.

* **Use portrait images,** for example 9:16. Give all slides the same ratio, so the arc stays even.
* **Use at least five slides,** so there are images on both sides of the centered one.
* **For a cutout look,** as in Monsoon, use product photos whose background is the same color as the section's **Background color**. The edges of the images then disappear into the section.
* **For a photo look,** as in Wise, use photos that fill the whole frame.

## Step 3: Set up the header

The **Header** is the area above the carousel.

1. Click the **Heading** block inside the Header and enter the section title, for example *Find Your Formula*.
2. To add a short line above the title, as in Monsoon, click **Add block** inside the Header and choose [Subheading](/blocks/subheading). Drag it above the heading.
3. Click the **Header** block to set **Text alignment** for desktop and mobile.

Do not need a title? Remove the Heading block.

## Step 4: Fill the slides

Click each **Orbit slide** block. The text of a slide is shown below the arc while that slide is in the center.

1. Upload the **Image**.
2. Fill in the text. You do not have to use every field: empty fields are not shown.
   * **Subheading:** a short line above the heading.
   * **Heading:** the slide title.
   * **Button:** the button text. Leave it empty to hide the button.
   * **Text:** a short description below the button.
3. Set the **Link** the button opens, and choose a **Button style**.
4. To add a slide, click **Add block** at the section level. Drag the slides to change their order.

The two demos fill the slides in different ways:

| | Wise | Monsoon |
| --- | --- | --- |
| **Heading** | Empty | The slide title, for example *Your Glow, Only Better* |
| **Button** | The product line name, for example *Creatine Daily* | A call to action, for example *Get the glow* |
| **Button style** | Link | Link |
| **Text** | A short description | Empty |

:::tip
With **Button style** set to **Link**, the button looks like underlined text. In Wise, this makes the product line name itself the link, without an extra button.
:::

## Step 5: Shape the arc

Click the section name and open the **Arc** settings. Change them while you watch the preview.

* **Slide width:** How wide each image is (16 to 40%). Smaller slides fit more images on the arc.
* **Arc width:** How far the slides spread to the sides (50 to 100%).
* **Arc depth:** How far the outer slides drop below the centered one (0 to 800 px). A deep arc tilts the outer images strongly, as in Wise. Set it to 0 for a straight row.

## Step 6: Set up motion and colors

#### Slider behavior

* Turn on **Autoplay** to turn the carousel by itself, and set **Change slide every** to choose how long each slide stays in the center.
* Set **Transition speed** to choose how fast the arc turns.

#### Colors

* **Background color** or **Background gradient:** Wise uses a soft gradient from light blue to light gray. Monsoon uses a flat light gray that matches its product photos.
* **Text color:** The color of the header and the slide text.
* **Custom arrows** and **Custom dots:** Turn these on to color the arrows and dots for this section only. Otherwise they follow your [Sliders](/theme-settings/sliders) theme settings.

## Step 7: Check mobile and spacing

Switch to the mobile preview in the top bar of the theme editor.

* **Slide heading too large on a phone?** Lower **Heading scale (mobile)** in each Orbit slide.
* **Header alignment:** Set **Text alignment (mobile)** in the Header block.
* **Space above or below the section:** Set **Distance top** and **Distance bottom** under **Section spacing**, and turn on **Show custom mobile spacing** for different values on mobile.

Click **Save** when you are done.

## Troubleshooting

* **A slide has no button:** The **Button** field of that slide is empty. Enter a button text.
* **The sides of the arc look empty:** Add more slides. The arc needs at least five to fill both sides of the centered slide.
* **The images on the arc have different heights:** The images have different ratios. Crop them all to the same portrait ratio.
* **The arrows or dots have the wrong colors:** Turn on **Custom arrows** or **Custom dots** in the section settings, or change your [Sliders](/theme-settings/sliders) theme settings for all sliders at once.

## Related articles

* [Orbit carousel](/sections/banners/orbit-carousel): every setting of the section
* [Slideshow](/sections/banners/slideshow): full-width slides, one at a time
* [Home page map](/getting-started/home-page-map): see where the Orbit carousels sit on the Wise and Monsoon home pages
* [How sections and blocks work in Wise](/getting-started/sections-and-blocks)
