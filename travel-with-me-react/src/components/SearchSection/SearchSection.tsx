import React, { useState } from 'react';
import type { SearchType } from '../../types';
import {
  SearchContainer,
  HeaderTitle,
  SearchChoices,
  ChoiceItem,
  DefaultSearch,
  FlightsSearch,
  SearchInput,
  SearchButton,
  InputGroup,
  FixedText,
} from './SearchSection.styles';

const SearchSection: React.FC = () => {
  const [activeSearch, setActiveSearch] = useState('search-all');
  const [searchQuery, setSearchQuery] = useState('');

  const searchTypes: SearchType[] = [
    {
      id: 'search-all',
      title: 'Where to?',
      placeholder: 'Places to go, things to do, hotels...',
      icon: 'fa-list',
    },
    {
      id: 'hotels',
      title: 'Stay somewhere Great',
      placeholder: 'Hotel name or destination',
      icon: 'fa-bed',
    },
    {
      id: 'things-to-do',
      title: 'Do something fun',
      placeholder: 'Attraction, activity or destination',
      icon: 'fa-camera',
    },
    {
      id: 'restaurants',
      title: 'Find places to eat',
      placeholder: 'Restaurant or Destination',
      icon: 'fa-cutlery',
    },
    {
      id: 'flights',
      title: 'Find the best flight',
      placeholder: '',
      icon: 'fa-plane',
    },
    {
      id: 'holiday-homes',
      title: 'Explore places to rent',
      placeholder: 'Destination',
      icon: 'fa-home',
    },
  ];

  const handleSearchTypeChange = (searchType: SearchType) => {
    setActiveSearch(searchType.id);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Implement search functionality
  };

  const handleFlightSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching flights');
    // Implement flight search functionality
  };

  const currentSearchType = searchTypes.find(type => type.id === activeSearch) || searchTypes[0];

  return (
    <SearchContainer>
      <HeaderTitle>{currentSearchType.title}</HeaderTitle>
      
      <SearchChoices>
        <ul>
          {searchTypes.map((searchType) => (
            <ChoiceItem
              key={searchType.id}
              className={activeSearch === searchType.id ? 'active' : ''}
              onClick={() => handleSearchTypeChange(searchType)}
            >
              <i className={`fa ${searchType.icon}`} aria-hidden="true"></i>
              {searchType.id === 'things-to-do' ? 'Things to Do' : 
               searchType.id === 'holiday-homes' ? 'Holiday Homes' :
               searchType.title.split(' ')[0]}
            </ChoiceItem>
          ))}
        </ul>

        {activeSearch === 'flights' ? (
          <FlightsSearch>
            <form onSubmit={handleFlightSearch}>
              <InputGroup>
                <i className="fas fa-plane-departure"></i>
                <FixedText>From:</FixedText>
                <input type="text" placeholder="Origin" />
              </InputGroup>
              <InputGroup>
                <i className="fas fa-plane-arrival"></i>
                <FixedText>To:</FixedText>
                <input type="text" placeholder="Destination" />
              </InputGroup>
              <InputGroup>
                <i className="fas fa-calendar-alt"></i>
                <input type="text" placeholder="1 Jan → 10 Jan" />
              </InputGroup>
              <InputGroup>
                <i className="fas fa-user-friends"></i>
                <input type="number" placeholder="1 Traveler" />
              </InputGroup>
              <SearchButton type="submit">Search</SearchButton>
            </form>
          </FlightsSearch>
        ) : (
          <DefaultSearch>
            <i className="fa-solid fa-magnifying-glass"></i>
            <SearchInput
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={currentSearchType.placeholder}
            />
            <SearchButton onClick={handleSearch}>Search</SearchButton>
          </DefaultSearch>
        )}
      </SearchChoices>
    </SearchContainer>
  );
};

export default SearchSection;