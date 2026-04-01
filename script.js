 const outputBox = document.getElementById('outputBox');
        const inputField = document.getElementById('inputValue');
        
        // Clean original string (remove <br> tags for processing)
        const originalText = "I love my country Pakistan. I like my city Faisalabad. I love my Homeland.";
        
        // Array for Cities methods
        let cities = ["Faisalabad", "Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];

        // Helper: Prints to Output Box
        function printOutput(htmlStr) {
            outputBox.innerHTML = htmlStr;
        }

        // Helper: Clears Output
        function clearOutput() {
            outputBox.innerHTML = "";
        }

        // Helper: Clears Input
        function clearInput() {
            inputField.value = "";
        }

        // Helper: Gets text (Prefers input box, falls back to original string)
        function getText() {
            let val = inputField.value.trim();
            return val ? val : originalText;
        }

        // 1. Convert to Lowercase
        function toLowercase() {
            let text = getText();
            printOutput(text.toLowerCase());
        }

        // 2. Convert to Uppercase
        function toUppercase() {
            let text = getText();
            printOutput(text.toUpperCase());
        }

        // 3. Convert to Capitalize (Title Case)
        function toCapitalize() {
            let text = getText();
            // Split into words, capitalize first letter, lower rest, join back
            let capitalized = text.split(' ').map(word => {
                if(!word) return "";
                return '<span style="text-transform: capitalize;">' + word + '</span>';
            }).join(' ');
            printOutput(capitalized);
        }

        // 4. Better Formatting (Lowercase all, then capitalize first letter)
        function betterFormatting() {
            let text = inputField.value.trim();
            if(!text) {
                printOutput("<span class='text-danger'>Please type some messy text in the Input box first!</span>");
                return;
            }
            text = text.toLowerCase();
            let formattedText = text.charAt(0).toUpperCase() + text.slice(1);
            printOutput(`Original: ${inputField.value} <br><br><strong>Formatted:</strong> <br>${formattedText}`);
        }

        // 5. Print All Cities
        function printAllCities() {
            let listHtml = "<strong>List of Cities:</strong><br><ol>";
            for(let i=0; i < cities.length; i++) {
                listHtml += `<li>${cities[i]}</li>`;
            }
            listHtml += "</ol>";
            printOutput(listHtml);
        }

        // 6. Add Your City In List
        function addCity() {
            let newCity = inputField.value.trim();
            if(!newCity) {
                printOutput("<span class='text-danger'>Please type a city name in the Input box to add it.</span>");
                return;
            }
            // Capitalize city name nicely
            newCity = newCity.charAt(0).toUpperCase() + newCity.slice(1).toLowerCase();
            cities.push(newCity);
            printOutput(`<strong>${newCity}</strong> has been successfully added to the list. <br><br>Click "Print All Cities" to see the updated list.`);
            clearInput();
        }

        // 7. Check Your City In List
        function checkCity() {
            let checkWord = inputField.value.trim();
            if(!checkWord) {
                printOutput("<span class='text-danger'>Please type a city name in the Input box to check.</span>");
                return;
            }
            
            // Case insensitive check
            let found = cities.some(city => city.toLowerCase() === checkWord.toLowerCase());
            
            if(found) {
                printOutput(`<span class='text-success'><strong>Yes!</strong> "${checkWord}" is in the list of cities.</span>`);
            } else {
                printOutput(`<span class='text-danger'><strong>Sorry!</strong> "${checkWord}" is NOT in the list. You can add it!</span>`);
            }
        }

        // 8. Find This Word
        function findWord() {
            let wordToFind = inputField.value.trim();
            if(!wordToFind) {
                printOutput("<span class='text-danger'>Please type a word in the Input box to find it in the Original String.</span>");
                return;
            }

            // Case-insensitive search using indexOf
            let lowerOriginal = originalText.toLowerCase();
            let lowerWord = wordToFind.toLowerCase();
            let index = lowerOriginal.indexOf(lowerWord);

            if(index !== -1) {
                printOutput(`The word <strong>"${wordToFind}"</strong> was found at index <strong>${index}</strong> in the Original String.`);
            } else {
                printOutput(`The word <strong>"${wordToFind}"</strong> was <span class='text-danger'>NOT found</span> in the Original String.`);
            }
        }

        // 9. Replace This Word
        function replaceWord() {
            let wordToReplace = inputField.value.trim();
            if(!wordToReplace) {
                printOutput("<span class='text-danger'>Please type the word you want to replace in the Input box.</span>");
                return;
            }

            // Prompt user for the replacement word
            let replacement = prompt(`Replace "${wordToReplace}" with what?`);
            
            if(replacement !== null) {
                // Using RegExp with 'gi' flag to replace all occurrences, case-insensitive
                let regex = new RegExp(wordToReplace, 'gi');
                let newText = originalText.replace(regex, replacement);
                
                printOutput(`<strong>Updated String:</strong> <br><br>${newText}`);
            } else {
                printOutput("<span class='text-danger'>Replacement cancelled.</span>");
            }
        }