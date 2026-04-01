from flask import Flask, request
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)

move_count = 0
full_cell = []

@app.route('/')
def main():
     return "Server is running"

@app.route('/move', methods=['POST'])
def move():

     global move_count
     move_count += 1
     global full_cell
     
     data = request.get_json()
     
     answer = {
          "full_cell": "False",
          "status": "Ok",
          "symbol": "X",
          "game_over": "False"
     }

     for cell in full_cell:
          if data['cell_id'] == cell:
               answer["full_cell"] = "True"
               full_cell.remove(data['cell_id'])
               move_count -= 1

     full_cell += data['cell_id']   
     
     print(full_cell)

     if move_count % 2 != 0:
          answer["symbol"] = "X"
     else:
          answer["symbol"] = "O"

     return answer

@app.route('/start', methods=['POST'])
def start():
     global move_count
     move_count = 0
     global full_cell
     full_cell = []
     return {"ok": "ok"}

if __name__ == '__main__':
    app.run(debug=True)