import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { nanoid } from 'nanoid';

let games = [
  {
    id: nanoid(),
    title: "Arc Raiders",
    category: "Шутер",
    description: "Ко-оп сай-фай шутер",
    price: 1800,
    developerId: "dev_1"
  },
  {
    id: nanoid(),
    title: "Helldivers 2",
    category: "Шутер",
    description: "Ко-оп сай-фай шутер в космосе от третьего лица",
    price: 2300,
    developerId: "dev_1"
  },
  {
    id: nanoid(),
    title: "Persona 3 Reload",
    category: "RPG",
    description: "Ремейк JRPG Persona 3",
    price: 3100,
    developerId: "dev_2"
  }
];

let developers = [
  { id: "dev_1", name: "Embark Studios", country: "Швеция" },
  { id: "dev_2", name: "Atlus", country: "Япония" }
];


const typeDefs = `#graphql
  type Game {
    id: ID!
    title: String!
    category: String!
    description: String!
    price: Int!
    developer: Developer!
  }

  type Developer {
    id: ID!
    name: String!
    country: String!
    games: [Game!]!
  }

  type Query {
    games: [Game!]!
    game(id: ID!): Game
    developers: [Developer!]!
    developer(id: ID!): Developer
  }

  type Mutation {
    createGame(title: String!, category: String!, description: String!, price: Int!, developerId: ID!): Game!
    createDeveloper(name: String!, country: String!): Developer!
  }
`;

const resolvers = {
  Query: {
    games: () => games,
    game: (_, { id }) => games.find(game => game.id === id),
    developers: () => developers,
    developer: (_, { id }) => developers.find(dev => dev.id === id),
  },
  Mutation: {
    createGame: (_, { title, category, description, price, developerId }) => {
      const newGame = {
        id: nanoid(),
        title,
        category,
        description,
        price,
        developerId
      };
      games.push(newGame);
      return newGame;
    },
    createDeveloper: (_, { name, country }) => {
      const newDeveloper = {
        id: nanoid(),
        name,
        country
      };
      developers.push(newDeveloper);
      return newDeveloper;
    }
  },
  Game: {
    developer: (parent) => developers.find(dev => dev.id === parent.developerId)
  },
  Developer: {
    games: (parent) => games.filter(game => game.developerId === parent.id)
  }
};

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`сервер запущен: ${url}`);