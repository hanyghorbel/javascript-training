class Item {
  constructor(name, sellIn, quality) {
    // this.name = name;
    // this.sellIn = sellIn;
    // this.quality = quality;
    if (new.target !== Item) {
      this.name = name;
      this.sellIn = sellIn;
      this.quality = quality;
      return;
    }
    switch (name) {
      case "Aged Brie":
        return new AgedBrie(name, sellIn, quality);
      case "Backstage passes":
        return new BackstagePasses(name, sellIn, quality);
      case "Sulfuras":
        return new Sulfuras(name, sellIn, quality);
      default:
        this.name = name;
        this.sellIn = sellIn;
        this.quality = quality;
    }
  }
  updateQuality(){
    this.sellIn--;
    if(this.quality >0) {
      this.quality--;
      if (this.sellIn < 0) this.quality--;
    }
  }
}

class Shop {
  constructor(items = []) {
    this.items = items;
  }

  updateQuality() {
    // for (let i = 0; i < this.items.length; i++) {
    //   if (this.items[i].name != 'Aged Brie' && this.items[i].name != 'Backstage passes') {
    //     // normal items
    //     if (this.items[i].quality > 0) {
    //       if (this.items[i].name != 'Sulfuras') {
    //         this.items[i].quality = this.items[i].quality - 1;
    //       }
    //     }
    //   } else {
    //     if (this.items[i].quality < 50) {
    //       // aged brie or backstage passes
    //       this.items[i].quality = this.items[i].quality + 1;
    //       if (this.items[i].name == 'Backstage passes') {
    //         //backstage passes
    //         if (this.items[i].sellIn < 11) {
    //           if (this.items[i].quality < 50) {
    //             this.items[i].quality = this.items[i].quality + 1;
    //           }
    //         }
    //         //backstage
    //         if (this.items[i].sellIn < 6) {
    //           if (this.items[i].quality < 50) {
    //             this.items[i].quality = this.items[i].quality + 1;
    //           }
    //         }
    //       }
    //     }
    //   }
    //   // other than sulfuras, sellIn decreases
    //   if (this.items[i].name != 'Sulfuras') {
    //     this.items[i].sellIn = this.items[i].sellIn - 1;
    //   }
    //   // after sellIn is passed
    //   if (this.items[i].sellIn < 0) {
    //     if (this.items[i].name != 'Aged Brie') {
    //       if (this.items[i].name != 'Backstage passes') {
    //         if (this.items[i].quality > 0) {
    //           if (this.items[i].name != 'Sulfuras') {
    //             // normal product
    //             this.items[i].quality = this.items[i].quality - 1;
    //           }
    //         }
    //       } else {
    //         // set quality to 0 for Backstage passes when sellIn<0
    //         this.items[i].quality = this.items[i].quality - this.items[i].quality;
    //       }
    //     } else {
    //       // Aged Brie gain on quality after sellIn<0
    //       if (this.items[i].quality < 50) {
    //         this.items[i].quality = this.items[i].quality + 1;
    //       }
    //     }
    //   }
    // }

    this.items.forEach(item=> item.updateQuality());
    return this.items;
  }
}
/*
the idea here is to change this if and all to plymorphism
we'll have a class per type of item
normal item
aged brie
BackstagePasses
Sulfuras
instead of having one updateQuality in the shop, we'd have a method per class that updates the quality and all
and it the the shop method, we just call the method on every object
 */
class AgedBrie extends Item{
  updateQuality(){

    if(this.quality<50) {
      this.quality++;
      if (this.sellIn < 0) this.quality++;
    }
    this.sellIn--;
  }
}
class BackstagePasses extends Item{
  updateQuality(){

    const QUALITY_AFTER_CONCERT=0;

    this.quality= this.sellIn>10 ? this.quality+1 :
      this.sellIn >5 ? this.quality+2 :
        this.sellIn >0 ? this.quality+3 :
          QUALITY_AFTER_CONCERT
    this.sellIn--;
  }
}
class Sulfuras extends Item{
  updateQuality() {};
}

module.exports = { Item, Shop, AgedBrie, BackstagePasses, Sulfuras }
