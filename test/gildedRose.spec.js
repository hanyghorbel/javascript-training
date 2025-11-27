const { Item, Shop} = require("../js/gildedRose"); // or: import { sum } from "./sum.js";

describe("update quality",()=>{

  it("should decrease quality by one everyday",()=>{
    const item= new Item("product",4,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(3);
    expect(item.quality).toBe(4);
  })
  it("should decrease quality twice as fast when sellIn<0",()=>{
    const item= new Item("product",0,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(3);
  })
  it("should never get quality negative",()=>{
    const item= new Item("product",3,0);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(0);
  })
  it("should never get quality exceeding 50",()=>{
    const item= new Item("Aged Brie",4,50);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(3);
    expect(item.quality).toBe(50);
  });
  it("should increase quality for Aged Brie",()=>{
    const item= new Item("Aged Brie",3,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(6);
  })
  it("should increase quality twice more for Aged Brie after sellIn",()=>{
    const item= new Item("Aged Brie",-2,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(-3);
    expect(item.quality).toBe(7);
  })
  it("should increase quality by one for Backstage passes when sellIn>10",()=>{
    const item= new Item("Backstage passes",12,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(11);
    expect(item.quality).toBe(6);
  })
  it("should increase quality by two for Backstage passes when 10 >= sellIn > 5",()=>{
    const item= new Item("Backstage passes",6,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(7);
  })
  it("should increase quality by two for Backstage passes when 5 >= sellIn >= 0",()=>{
    const item= new Item("Backstage passes",4,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(3);
    expect(item.quality).toBe(8);
  })
  it("should set quality to 0 after the concert",()=>{
    const item= new Item("Backstage passes",0,5);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  })
  it("should not change quality for Sulfuras",()=>{
    const item= new Item("Sulfuras",5,80);
    const shop = new Shop([item]);

    shop.updateQuality()

    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(80);
  })


})
