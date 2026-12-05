// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  switch (name) {
    case 'Pure Strawberry Joy':
      return .5;
    case 'Energizer':
    case 'Green Garden':
      return 1.5;
    case 'Tropical Island':
      return 3;
    case 'All or Nothing':
      return 5;
    default:
      return 2.5;
  }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let total = []
  for (let i=0; i< limes.length; i++) {
    let lime = limes[i]
    switch (lime) {
      case 'small':
        if (lime === 'small') {
          total.push(6)
        }
        break;
      case 'medium':
        if (lime === 'medium') {
          total.push(8);
        }
        break;
      case 'large':
        if (lime === 'large') {
          total.push(10)
        }
        break;
        }
  }
  let sum = 0;
    let count = 0;
    for (let i = 0; i < total.length; i++) {
      if (sum >= wedgesNeeded) {
        break;
      } else {
        sum += total[i];
        count++
      }
    }
    return count;
}
/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let orderTimes = []
  for (let i=0; i< orders.length; i++) {
    let order = orders[i]
    switch (order) {
      case 'Pure Strawberry Joy':
        if (order === 'Pure Strawberry Joy') {
          orderTimes.push(.5)
          break;
        }
      case 'Energizer':
        if (order === 'Energizer') {
          orderTimes.push(1.5);
          break;
        }
      case 'Green Garden':
        if (order === 'Green Garden') {
          orderTimes.push(1.5);
          break;
        }
      case 'Tropical Island':
        if (order === 'Tropical Island') {
          orderTimes.push(3);
          break;
        }
      case 'All or Nothing':
        if (order === 'All or Nothing') {
          orderTimes.push(5);
          break;
        }
      default:
        orderTimes.push(2.5);
        break;
        }
    
}

let index,
    sum = 0;

orderTimes.some(function(a, i) {
    index = i;
    if (sum + a > timeLeft) {
        return true;
    }
    sum += a;
});
  if (sum < timeLeft) {
    index += 1
  } else if (sum > timeLeft) {
    return orders
  }
  orders.splice(0,index)
  return orders
}
