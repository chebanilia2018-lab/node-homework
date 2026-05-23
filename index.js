import { isProductionMode } from './config.js';
import { getUserGreeting } from './message.js';

const isProd = isProductionMode();

console.log('Is production:', isProd);

console.log(getUserGreeting());