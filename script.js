 function calculateAverage() {
            const n1 = parseFloat(document.getElementById('num1').value) || 0;
            const n2 = parseFloat(document.getElementById('num2').value) || 0;
            const n3 = parseFloat(document.getElementById('num3').value) || 0;
            const n4 = parseFloat(document.getElementById('num4').value) || 0;

            const average = (n1 + n2 + n3 + n4) / 4;

            document.getElementById('result').innerText = `Average: ${average.toFixed(2)}`;
        }

        function clearFields() {
            document.getElementById('num1').value = '';
            document.getElementById('num2').value = '';
            document.getElementById('num3').value = '';
            document.getElementById('num4').value = '';
            document.getElementById('result').innerText = '';
        }
