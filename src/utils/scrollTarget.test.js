import { scrollImmediately } from "./scrollTarget";
test("detail reset uses synchronous nonanimated scrolling and restores the author's CSS", () => {
  const root = document.documentElement;
  root.style.setProperty("scroll-behavior", "smooth");
  const scroll = jest.spyOn(window, "scrollTo").mockImplementation(() => {
    expect(root.style.getPropertyValue("scroll-behavior")).toBe("auto");
    expect(root.style.getPropertyPriority("scroll-behavior")).toBe("important");
  });
  scrollImmediately();
  expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
  expect(root.style.getPropertyValue("scroll-behavior")).toBe("smooth");
  root.style.removeProperty("scroll-behavior");
  scroll.mockRestore();
});
