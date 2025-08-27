import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
public class Main {
    private final int childrenPerParent;
    private final List<Integer> heap;
    public Main(int powerOfTwoExponent) {
        if (powerOfTwoExponent < 0) {
            throw new IllegalArgumentException("Exponent must be non-negative.");
        }
        this.childrenPerParent = (int) Math.pow(2, powerOfTwoExponent);
        this.heap = new ArrayList<>();
    }
    public void insert(int value) {
        heap.add(value);
        heapifyUp(heap.size() - 1);
    }
    public int popMax() {
        if (heap.isEmpty()) {
            throw new NoSuchElementException("Heap is empty.");
        }
        int max = heap.get(0);
        int lastValue = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, lastValue);
            heapifyDown(0);
        }
        return max;
    }
    public int size() {
        return heap.size();
    }
    public boolean isEmpty() {
        return heap.isEmpty();
    }
    private void heapifyUp(int childIndex) {
        if (childIndex == 0) {
            return;
        }
        int parentIndex = (childIndex - 1) / childrenPerParent;
        while (childIndex > 0 && heap.get(childIndex) > heap.get(parentIndex)) {
            swap(childIndex, parentIndex);
            childIndex = parentIndex;
            parentIndex = (childIndex - 1) / childrenPerParent;
        }
    }
    private void heapifyDown(int parentIndex) {
        while (true) {
            int largestIndex = parentIndex;
            int firstChildIndex = parentIndex * childrenPerParent + 1;
            for (int i = 0; i < childrenPerParent; i++) {
                int childIndex = firstChildIndex + i;
                if (childIndex < heap.size() && heap.get(childIndex) > heap.get(largestIndex)) {
                    largestIndex = childIndex;
                }
            }
            if (largestIndex != parentIndex) {
                swap(parentIndex, largestIndex);
                parentIndex = largestIndex;
            } else {
                break;
            }
        }
    }
    private void swap(int i, int j) {
        int temp = heap.get(i);
        heap.set(i, heap.get(j));
        heap.set(j, temp);
    }
    public static void main(String[] args) {
        System.out.println("Testing with children per parent = 2^1 = 2");
        Main heap1 = new Main(1);
        heap1.insert(50);
        heap1.insert(30);
        heap1.insert(40);
        heap1.insert(10);
        heap1.insert(60);
        heap1.insert(20);
        heap1.insert(70);
        System.out.println("Heap size: " + heap1.size());
        System.out.println("Popping max: " + heap1.popMax());
        System.out.println("Popping max: " + heap1.popMax()); 
        System.out.println("Popping max: " + heap1.popMax()); 
        System.out.println("Popping max: " + heap1.popMax()); 
        System.out.println("Popping max: " + heap1.popMax()); 
        System.out.println("Heap size after pops: " + heap1.size());
        System.out.println("\n----------------------------------\n");
        System.out.println("Testing with children per parent = 2^3 = 8");
        Main heap2 = new Main(3);
        for (int i = 0; i < 20; i++) {
            heap2.insert((int) (Math.random() * 100));
        }
        System.out.println("Heap size: " + heap2.size());
        System.out.println("Popping max elements:");
        while (!heap2.isEmpty()) {
            System.out.print(heap2.popMax() + " ");
        }
        System.out.println("\nHeap size after all pops: " + heap2.size());
        System.out.println("\n----------------------------------\n");
        System.out.println("Testing with children per parent = 2^0 = 1 (linked list)");
        Main heap3 = new Main(0);
        heap3.insert(5);
        heap3.insert(3);
        heap3.insert(8);
        System.out.println("Popping max: " + heap3.popMax()); // Expected: 8
    }
}
