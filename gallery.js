const galleries = {
  sentinel: [
    ["Sentinel Hills email flyer", "sentinel-flyer.webp"],
    ["Sentinel Hills social carousel", "sentinel-carousel.webp"],
  ],
  ski: [
    ["The Perks of Buying New", "ski-1.webp"],
    ["Homeowners insurance comparison", "ski-2.webp"],
    ["Builder finishes and warranty coverage", "ski-3.webp"],
    ["720 Ski Spray Point tour invitation", "ski-4.webp"],
  ],
  morris: [
    ["345 Morris Avenue · Earlier poster concept", "morris-before.webp"],
    ["345 Morris Avenue · Revised carousel", "morris-after.webp"],
  ],
  baton: [["1844 Baton Court · Listing cover", "collection-baton.webp"]],
  leeRoad: [["Lee Road 155 · Land flyer and directional map", "collection-lee-road.webp"]],
  plains: [["This Week on the Plains · November 30 to December 7", "collection-plains.webp"]],
  candler: [
    ["Candler Way · Exterior", "collection-candler-1.webp"],
    ["Candler Way · Kitchen", "collection-candler-2.webp"],
    ["Candler Way · Living room", "collection-candler-3.webp"],
    ["Candler Way · Primary bedroom", "collection-candler-4.webp"],
    ["Candler Way · Tour invitation", "collection-candler-5.webp"],
  ],
  antler: [["Antler Ridge · Open house flyer", "collection-antler.webp"]],
  connect: [["The Key Connect · Issue 25 cover", "key-connect.webp"]],
};
const dialog = document.querySelector("#gallery");
const image = document.querySelector("#gallery-image");
const title = document.querySelector("#gallery-title");
const status = document.querySelector("#page-status");
const previous = document.querySelector("#prev");
const next = document.querySelector("#next");
let items = [];
let current = 0;
let trigger;

function renderImage(index) {
  current = index;
  const [description, file] = items[index];
  title.textContent = description;
  image.src = "assets/" + file;
  image.alt = description;
  status.textContent = `${index + 1} of ${items.length}`;
  previous.disabled = index === 0;
  next.disabled = index === items.length - 1;
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    trigger = button;
    items = galleries[button.dataset.gallery];
    renderImage(Number(button.dataset.start));
    dialog.showModal();
  });
});
previous.addEventListener("click", () => renderImage(current - 1));
next.addEventListener("click", () => renderImage(current + 1));
document.querySelector("#close-gallery").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => trigger?.focus());
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" && !previous.disabled) renderImage(current - 1);
  if (event.key === "ArrowRight" && !next.disabled) renderImage(current + 1);
});
