var results = [5.26, 10.04, 9.42, 1.23, 5.42];


function Average(results){
    var resultSum = 0;

    for (var i=0; i < results.length; i++) {
        resultSum += results[i];
    }
    return resultSum / results.length;
}

var average=Average(results);
var roundedAverage = Math.round(average * 100)/100;
var outcomeMessage = "Mean Average is " + roundedAverage;
console.log(outcomeMessage);

