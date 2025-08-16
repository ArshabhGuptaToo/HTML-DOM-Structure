var numbers = [10, 2, 4, 5, 6]
            document.write(numbers[3])
            document.write("<br>")
            let x = numbers.sort()
            document.write(x)
            document.write("<br>")
            document.write(numbers.join(" *** "))
            document.write("<br>")
            document.write(numbers.pop() + " has been popped out of " + [10, 2, 4, 5, 6])
            document.write("<br>")
            document.write(numbers)
            document.write("<br>")
for (let i = 0; i < numbers.length; i++) 
    {
        alert("The number is: " + i)
        document.write(numbers[i] + "<br>")
    }