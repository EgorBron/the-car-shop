import { makeAutoObservable, runInAction } from "mobx";

class FavoritesStore {
  favorites = new Map<number, true>();

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    try {
      const raw = localStorage.getItem("favorites");
      if (raw) {
        const arr: number[] = JSON.parse(raw);
        runInAction(() => {
          arr.forEach((id) => this.favorites.set(id, true));
        });
      }
    } catch (e) {}
  }

  isFavorite(id: number) {
    return this.favorites.has(id);
  }

  toggle(id: number) {
    if (this.favorites.has(id)) this.favorites.delete(id);
    else this.favorites.set(id, true);
    this.save();
  }

  save() {
    try {
      localStorage.setItem("favorites", JSON.stringify(Array.from(this.favorites.keys())));
    } catch (e) {}
  }
}

export default new FavoritesStore();
