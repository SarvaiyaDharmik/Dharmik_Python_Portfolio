from flask import Flask, render_template, send_from_directory

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

# ✅ Resume download route
@app.route('/resume')
def resume():
    return send_from_directory('static/resume', 'resume.pdf', as_attachment=True)

if __name__ == '__main__':
    app.run(debug=True, port=5000)