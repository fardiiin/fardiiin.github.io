# Fardin Islam Mahin | Portfolio

**[Visit my portfolio](https://fardiiin.github.io/)** · [Experience](https://fardiiin.github.io/#experience) · [LinkedIn](https://www.linkedin.com/in/fardin-islam-mahin/)

I’m an Industrial & Production Engineering graduate working in procurement and supply chain management. My portfolio brings together my professional experience and analytics projects, from investigating customer cancellations to tracking sales performance.

## Selected projects

<table>
  <tr>
    <td width="32%"><a href="https://github.com/fardiiin/ostad-ds-32/tree/main/Digits_recognition_knn"><img src="assets/digits.webp" alt="Handwritten digit recognition" width="280"></a></td>
    <td>
      <a href="https://github.com/fardiiin/ostad-ds-32/tree/main/Digits_recognition_knn"><strong>Handwritten Digit Recognition with KNN</strong></a><br>
      <em>Python · scikit-learn · OpenCV</em>
      <p>I used three nearest neighbors to classify MNIST digits with 97.05% test accuracy, then tried the classifier on my own handwriting.</p>
    </td>
  </tr>
  <tr>
    <td width="32%"><a href="https://github.com/fardiiin/fitly-customer-churn-analysis"><img src="assets/fitly.webp" alt="Fit.ly Customer Churn &amp; Retention Strategy" width="280"></a></td>
    <td>
      <a href="https://github.com/fardiiin/fitly-customer-churn-analysis"><strong>Fit.ly Customer Churn &amp; Retention Strategy</strong></a><br>
      <em>Python · pandas · Matplotlib</em>
      <p>Which accounts carry a cancellation flag? I compared support resolution times, recorded activity and plan type across 400 accounts to recommend retention experiments.</p>
    </td>
  </tr>
  <tr>
    <td width="32%"><a href="https://github.com/fardiiin/Pizza-Sales-KPIs-Trends-and-Insights"><img src="assets/02.jpg" alt="Pizza Sales KPIs, Trends &amp; Insights" width="280"></a></td>
    <td>
      <a href="https://github.com/fardiiin/Pizza-Sales-KPIs-Trends-and-Insights"><strong>Pizza Sales KPIs, Trends &amp; Insights</strong></a><br>
      <em>PostgreSQL · Power BI</em>
      <p>I used SQL to calculate revenue and order metrics, then built a dashboard to compare sales trends and product performance.</p>
    </td>
  </tr>
  <tr>
    <td width="32%"><a href="https://github.com/fardiiin/Coffee-Sales-Excel"><img src="assets/0.jpg" alt="Coffee Sales Dashboard" width="280"></a></td>
    <td>
      <a href="https://github.com/fardiiin/Coffee-Sales-Excel"><strong>Coffee Sales Dashboard</strong></a><br>
      <em>Microsoft Excel</em>
      <p>I combined customer and order records with XLOOKUP and INDEX-MATCH, then built an interactive dashboard with PivotTables, slicers and a timeline.</p>
    </td>
  </tr>
  <tr>
    <td width="32%"><a href="https://github.com/fardiiin/ostad-ds-32/tree/main/Customer_Segmentation_RFM_using_K_Mean_Clustering"><img src="assets/05.jpg" alt="Customer Segmentation" width="280"></a></td>
    <td>
      <a href="https://github.com/fardiiin/ostad-ds-32/tree/main/Customer_Segmentation_RFM_using_K_Mean_Clustering"><strong>Customer Segmentation</strong></a><br>
      <em>Python · pandas · scikit-learn</em>
      <p>I grouped customers by how recently they bought, how often they ordered and how much they spent, using RFM analysis and K-Means clustering.</p>
    </td>
  </tr>
</table>

## About the website

This single-page portfolio runs on GitHub Pages using HTML, CSS and vanilla JavaScript. Visitors can filter projects by Analytics or Data Visualization and switch between light, dark and system themes. Desktop visitors can scroll horizontally or use the arrows to browse two projects at a time. Mobile visitors see all matching projects in a single column. The browser remembers their theme preference.

<details>
<summary><strong>Local preview and maintenance</strong></summary>

Open [index.html](index.html) in a browser, or run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://127.0.0.1:8000/). The site requires no build step or package installation.

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, project cards, navigation and contact links |
| [style.css](style.css) | Responsive layout, typography and color themes |
| [app.js](app.js) | Project filters, result count and saved theme preference |
| [assets/](assets/) | Portrait and project covers |

To add a project, copy an existing project card in `index.html`, update both links and the cover image, and set `data-category` to `ml` for Analytics or `bi` for Data Visualization. Update the card numbers, the initial count in `#filter-status` and the project table above.

</details>
