import React from 'react';
import Hero from './HomeComponent/Hero';
import HomeCategory from './HomeComponent/HomeCategory';
import PopularProducts from './HomeComponent/PopularProducts/PopularProducts';
import LatestExclusive from './HomeComponent/LatestExclusive';
import NewProducts from './HomeComponent/NewProducts/NewProducts';
import Collection from './HomeComponent/Collection';
import Support from './HomeComponent/Support';

const Home = () => {
    return (
        <div>
          <Hero></Hero>
          <HomeCategory></HomeCategory>
          <PopularProducts></PopularProducts>
          <LatestExclusive></LatestExclusive>
          <NewProducts></NewProducts>
          <Collection></Collection>
          <Support></Support>
        </div>
    );
};

export default Home;